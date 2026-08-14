import { query } from '../db/index.js';
import { Entry, EntryImage, EntryAudio, EntryMedia } from '@daily/shared';
import { nanoid } from 'nanoid';

export class EntryModel {
  static async findAll(page = 1, pageSize = 20) {
    const offset = (page - 1) * pageSize;
    
    const countResult = await query('SELECT COUNT(*) FROM entries');
    const total = parseInt(countResult.rows[0].count);
    
    const result = await query(
      'SELECT * FROM entries ORDER BY date DESC LIMIT $1 OFFSET $2',
      [pageSize, offset]
    );
    
    const entries = await Promise.all(
      result.rows.map(row => this.findById(row.id))
    );
    
    return {
      data: entries.filter((e): e is Entry => e !== null),
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    };
  }

  static async findById(id: string): Promise<Entry | null> {
    const result = await query('SELECT * FROM entries WHERE id = $1', [id]);
    
    if (result.rows.length === 0) {
      return null;
    }
    
    const entry = result.rows[0];
    
    // Fetch related data
    const [images, audio, media] = await Promise.all([
      this.getImages(id),
      this.getAudio(id),
      this.getMedia(id),
    ]);
    
    return {
      id: entry.id,
      date: entry.date,
      title: entry.title,
      content: entry.content,
      images,
      audio: audio[0] || undefined,
      media,
      createdAt: entry.created_at,
      updatedAt: entry.updated_at,
    };
  }

  static async findByDate(date: string): Promise<Entry | null> {
    const result = await query('SELECT * FROM entries WHERE date = $1', [date]);
    
    if (result.rows.length === 0) {
      return null;
    }
    
    return this.findById(result.rows[0].id);
  }

  static async create(data: { date: string; title?: string; content?: string }) {
    const id = nanoid();
    
    await query(
      'INSERT INTO entries (id, date, title, content) VALUES ($1, $2, $3, $4)',
      [id, data.date, data.title, data.content]
    );
    
    return this.findById(id);
  }

  static async update(id: string, data: { title?: string; content?: string }) {
    await query(
      'UPDATE entries SET title = COALESCE($2, title), content = COALESCE($3, content), updated_at = CURRENT_TIMESTAMP WHERE id = $1',
      [id, data.title, data.content]
    );
    
    return this.findById(id);
  }

  static async delete(id: string) {
    await query('DELETE FROM entries WHERE id = $1', [id]);
  }

  static async addImage(entryId: string, data: { url: string; filename: string; caption?: string; order: number }) {
    const id = nanoid();
    
    await query(
      'INSERT INTO entry_images (id, entry_id, url, filename, caption, "order") VALUES ($1, $2, $3, $4, $5, $6)',
      [id, entryId, data.url, data.filename, data.caption, data.order]
    );
    
    return id;
  }

  static async addAudio(entryId: string, data: { url: string; filename: string; title?: string; artist?: string }) {
    const id = nanoid();
    
    // Remove existing audio for this entry
    await query('DELETE FROM entry_audio WHERE entry_id = $1', [entryId]);
    
    await query(
      'INSERT INTO entry_audio (id, entry_id, url, filename, title, artist) VALUES ($1, $2, $3, $4, $5, $6)',
      [id, entryId, data.url, data.filename, data.title, data.artist]
    );
    
    return id;
  }

  static async addMedia(entryId: string, data: { type: string; url: string; title?: string; description?: string; order: number }) {
    const id = nanoid();
    
    await query(
      'INSERT INTO entry_media (id, entry_id, type, url, title, description, "order") VALUES ($1, $2, $3, $4, $5, $6, $7)',
      [id, entryId, data.type, data.url, data.title, data.description, data.order]
    );
    
    return id;
  }

  static async deleteImage(id: string) {
    await query('DELETE FROM entry_images WHERE id = $1', [id]);
  }

  static async deleteAudio(entryId: string) {
    await query('DELETE FROM entry_audio WHERE entry_id = $1', [entryId]);
  }

  static async deleteMedia(id: string) {
    await query('DELETE FROM entry_media WHERE id = $1', [id]);
  }

  private static async getImages(entryId: string): Promise<EntryImage[]> {
    const result = await query(
      'SELECT * FROM entry_images WHERE entry_id = $1 ORDER BY "order"',
      [entryId]
    );
    
    return result.rows.map(row => ({
      id: row.id,
      url: row.url,
      filename: row.filename,
      caption: row.caption,
      order: row.order,
    }));
  }

  private static async getAudio(entryId: string): Promise<EntryAudio[]> {
    const result = await query(
      'SELECT * FROM entry_audio WHERE entry_id = $1',
      [entryId]
    );
    
    return result.rows.map(row => ({
      id: row.id,
      url: row.url,
      filename: row.filename,
      title: row.title,
      artist: row.artist,
    }));
  }

  private static async getMedia(entryId: string): Promise<EntryMedia[]> {
    const result = await query(
      'SELECT * FROM entry_media WHERE entry_id = $1 ORDER BY "order"',
      [entryId]
    );
    
    return result.rows.map(row => ({
      id: row.id,
      type: row.type,
      url: row.url,
      title: row.title,
      description: row.description,
      order: row.order,
    }));
  }
}
