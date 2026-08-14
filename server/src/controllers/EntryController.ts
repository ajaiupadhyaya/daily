import { Request, Response } from 'express';
import { EntryModel } from '../models/Entry.js';
import { ApiResponse, CreateEntryRequest } from '@daily/shared';

export class EntryController {
  static async getAll(req: Request, res: Response) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const pageSize = parseInt(req.query.pageSize as string) || 20;
      
      const result = await EntryModel.findAll(page, pageSize);
      
      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      console.error('Error fetching entries:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch entries',
      });
    }
  }

  static async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const entry = await EntryModel.findById(id);
      
      if (!entry) {
        return res.status(404).json({
          success: false,
          error: 'Entry not found',
        });
      }
      
      res.json({
        success: true,
        data: entry,
      });
    } catch (error) {
      console.error('Error fetching entry:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch entry',
      });
    }
  }

  static async getByDate(req: Request, res: Response) {
    try {
      const { date } = req.params;
      const entry = await EntryModel.findByDate(date);
      
      if (!entry) {
        return res.status(404).json({
          success: false,
          error: 'Entry not found',
        });
      }
      
      res.json({
        success: true,
        data: entry,
      });
    } catch (error) {
      console.error('Error fetching entry:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch entry',
      });
    }
  }

  static async create(req: Request, res: Response) {
    try {
      const { date, title, content, media } = req.body as CreateEntryRequest;
      
      if (!date) {
        return res.status(400).json({
          success: false,
          error: 'Date is required',
        });
      }
      
      // Check if entry already exists for this date
      const existing = await EntryModel.findByDate(date);
      if (existing) {
        return res.status(409).json({
          success: false,
          error: 'Entry already exists for this date',
        });
      }
      
      const entry = await EntryModel.create({ date, title, content });
      
      // Handle uploaded files
      const files = req.files as { [fieldname: string]: Express.Multer.File[] };
      
      if (files?.images) {
        for (let i = 0; i < files.images.length; i++) {
          const file = files.images[i];
          await EntryModel.addImage(entry!.id, {
            url: `/uploads/${file.filename}`,
            filename: file.originalname,
            order: i,
          });
        }
      }
      
      if (files?.audio && files.audio.length > 0) {
        const file = files.audio[0];
        await EntryModel.addAudio(entry!.id, {
          url: `/uploads/${file.filename}`,
          filename: file.originalname,
        });
      }
      
      // Handle media links
      if (media && media.length > 0) {
        for (let i = 0; i < media.length; i++) {
          await EntryModel.addMedia(entry!.id, {
            ...media[i],
            order: i,
          });
        }
      }
      
      const updatedEntry = await EntryModel.findById(entry!.id);
      
      res.status(201).json({
        success: true,
        data: updatedEntry,
      });
    } catch (error) {
      console.error('Error creating entry:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to create entry',
      });
    }
  }

  static async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { title, content, media } = req.body;
      
      const entry = await EntryModel.findById(id);
      if (!entry) {
        return res.status(404).json({
          success: false,
          error: 'Entry not found',
        });
      }
      
      await EntryModel.update(id, { title, content });
      
      // Handle uploaded files
      const files = req.files as { [fieldname: string]: Express.Multer.File[] };
      
      if (files?.images) {
        const currentImageCount = entry.images.length;
        for (let i = 0; i < files.images.length; i++) {
          const file = files.images[i];
          await EntryModel.addImage(id, {
            url: `/uploads/${file.filename}`,
            filename: file.originalname,
            order: currentImageCount + i,
          });
        }
      }
      
      if (files?.audio && files.audio.length > 0) {
        const file = files.audio[0];
        await EntryModel.addAudio(id, {
          url: `/uploads/${file.filename}`,
          filename: file.originalname,
        });
      }
      
      // Handle media links
      if (media && media.length > 0) {
        const currentMediaCount = entry.media.length;
        for (let i = 0; i < media.length; i++) {
          await EntryModel.addMedia(id, {
            ...media[i],
            order: currentMediaCount + i,
          });
        }
      }
      
      const updatedEntry = await EntryModel.findById(id);
      
      res.json({
        success: true,
        data: updatedEntry,
      });
    } catch (error) {
      console.error('Error updating entry:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to update entry',
      });
    }
  }

  static async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      
      const entry = await EntryModel.findById(id);
      if (!entry) {
        return res.status(404).json({
          success: false,
          error: 'Entry not found',
        });
      }
      
      await EntryModel.delete(id);
      
      res.json({
        success: true,
        data: { message: 'Entry deleted successfully' },
      });
    } catch (error) {
      console.error('Error deleting entry:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to delete entry',
      });
    }
  }

  static async deleteImage(req: Request, res: Response) {
    try {
      const { imageId } = req.params;
      await EntryModel.deleteImage(imageId);
      
      res.json({
        success: true,
        data: { message: 'Image deleted successfully' },
      });
    } catch (error) {
      console.error('Error deleting image:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to delete image',
      });
    }
  }

  static async deleteAudio(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await EntryModel.deleteAudio(id);
      
      res.json({
        success: true,
        data: { message: 'Audio deleted successfully' },
      });
    } catch (error) {
      console.error('Error deleting audio:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to delete audio',
      });
    }
  }

  static async deleteMedia(req: Request, res: Response) {
    try {
      const { mediaId } = req.params;
      await EntryModel.deleteMedia(mediaId);
      
      res.json({
        success: true,
        data: { message: 'Media deleted successfully' },
      });
    } catch (error) {
      console.error('Error deleting media:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to delete media',
      });
    }
  }
}
