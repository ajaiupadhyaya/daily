import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createEntry } from '../api/entries';
import styles from './CreateEntryPage.module.css';

export default function CreateEntryPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    title: '',
    content: '',
    mediaLinks: [{ type: 'tweet', url: '', title: '' }],
  });

  const [images, setImages] = useState<File[]>([]);
  const [audio, setAudio] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.date) {
      setError('Date is required');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const data = new FormData();
      data.append('date', formData.date);
      if (formData.title) data.append('title', formData.title);
      if (formData.content) data.append('content', formData.content);

      // Add images
      images.forEach((image) => {
        data.append('images', image);
      });

      // Add audio
      if (audio) {
        data.append('audio', audio);
      }

      // Add media links
      const validMedia = formData.mediaLinks.filter(m => m.url);
      if (validMedia.length > 0) {
        data.append('media', JSON.stringify(validMedia));
      }

      const entry = await createEntry(data);
      navigate(`/entry/${entry.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create entry');
      setLoading(false);
    }
  };

  const addMediaLink = () => {
    setFormData({
      ...formData,
      mediaLinks: [...formData.mediaLinks, { type: 'tweet', url: '', title: '' }],
    });
  };

  const updateMediaLink = (index: number, field: string, value: string) => {
    const updated = [...formData.mediaLinks];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, mediaLinks: updated });
  };

  const removeMediaLink = (index: number) => {
    setFormData({
      ...formData,
      mediaLinks: formData.mediaLinks.filter((_, i) => i !== index),
    });
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>NEW ENTRY</h1>
        <button
          type="button"
          onClick={() => navigate('/')}
          className={styles.cancelButton}
        >
          CANCEL
        </button>
      </header>

      {error && <div className={styles.error}>{error}</div>}

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.field}>
          <label htmlFor="date" className={styles.label}>
            DATE *
          </label>
          <input
            type="date"
            id="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            required
            className={styles.input}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="title" className={styles.label}>
            TITLE
          </label>
          <input
            type="text"
            id="title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="Optional title"
            className={styles.input}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="content" className={styles.label}>
            CONTENT
          </label>
          <textarea
            id="content"
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            placeholder="Write something..."
            rows={10}
            className={styles.textarea}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="images" className={styles.label}>
            IMAGES
          </label>
          <input
            type="file"
            id="images"
            accept="image/*"
            multiple
            onChange={(e) => setImages(Array.from(e.target.files || []))}
            className={styles.fileInput}
          />
          {images.length > 0 && (
            <div className={styles.fileList}>
              {images.map((file, i) => (
                <span key={i} className={styles.fileName}>
                  {file.name}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="audio" className={styles.label}>
            AUDIO
          </label>
          <input
            type="file"
            id="audio"
            accept="audio/*"
            onChange={(e) => setAudio(e.target.files?.[0] || null)}
            className={styles.fileInput}
          />
          {audio && <div className={styles.fileName}>{audio.name}</div>}
        </div>

        <div className={styles.field}>
          <div className={styles.labelRow}>
            <label className={styles.label}>MEDIA LINKS</label>
            <button
              type="button"
              onClick={addMediaLink}
              className={styles.addButton}
            >
              + ADD
            </button>
          </div>
          
          {formData.mediaLinks.map((media, index) => (
            <div key={index} className={styles.mediaLinkGroup}>
              <select
                value={media.type}
                onChange={(e) => updateMediaLink(index, 'type', e.target.value)}
                className={styles.select}
              >
                <option value="tweet">Tweet</option>
                <option value="tiktok">TikTok</option>
                <option value="youtube">YouTube</option>
                <option value="link">Link</option>
              </select>
              
              <input
                type="url"
                placeholder="URL"
                value={media.url}
                onChange={(e) => updateMediaLink(index, 'url', e.target.value)}
                className={styles.input}
              />
              
              <input
                type="text"
                placeholder="Title (optional)"
                value={media.title}
                onChange={(e) => updateMediaLink(index, 'title', e.target.value)}
                className={styles.input}
              />
              
              <button
                type="button"
                onClick={() => removeMediaLink(index)}
                className={styles.removeButton}
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        <button
          type="submit"
          disabled={loading}
          className={styles.submitButton}
        >
          {loading ? 'CREATING...' : 'CREATE ENTRY'}
        </button>
      </form>
    </div>
  );
}
