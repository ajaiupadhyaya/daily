import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Entry } from '@daily/shared';
import { fetchEntry, deleteEntry } from '../api/entries';
import AudioPlayer from '../components/AudioPlayer';
import MediaEmbed from '../components/MediaEmbed';
import styles from './EntryPage.module.css';

export default function EntryPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [entry, setEntry] = useState<Entry | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      loadEntry();
    }
  }, [id]);

  const loadEntry = async () => {
    try {
      setLoading(true);
      const data = await fetchEntry(id!);
      setEntry(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load entry');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this entry?')) {
      return;
    }

    try {
      await deleteEntry(id!);
      navigate('/');
    } catch (err) {
      alert('Failed to delete entry');
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.loadingText}>LOADING...</div>
      </div>
    );
  }

  if (error || !entry) {
    return (
      <div className={styles.error}>
        <p>{error || 'Entry not found'}</p>
        <button onClick={() => navigate('/')} className={styles.backButton}>
          ← BACK
        </button>
      </div>
    );
  }

  return (
    <article className={styles.entry}>
      <header className={styles.header}>
        <time className={styles.date}>{formatDate(entry.date)}</time>
        {entry.title && <h1 className={styles.title}>{entry.title}</h1>}
        <div className={styles.actions}>
          <button onClick={() => navigate('/')} className={styles.actionButton}>
            ← BACK
          </button>
          <button onClick={handleDelete} className={styles.actionButton}>
            DELETE
          </button>
        </div>
      </header>

      {entry.images.length > 0 && (
        <div className={styles.gallery}>
          {entry.images.map((image) => (
            <figure key={image.id} className={styles.figure}>
              <img
                src={image.url}
                alt={image.caption || 'Entry image'}
                className={styles.image}
              />
              {image.caption && (
                <figcaption className={styles.caption}>{image.caption}</figcaption>
              )}
            </figure>
          ))}
        </div>
      )}

      {entry.audio && (
        <div className={styles.audioSection}>
          <h3 className={styles.sectionTitle}>AUDIO</h3>
          <AudioPlayer audio={entry.audio} />
        </div>
      )}

      {entry.content && (
        <div className={styles.content}>
          <div className={styles.contentText}>{entry.content}</div>
        </div>
      )}

      {entry.media.length > 0 && (
        <div className={styles.mediaSection}>
          <h3 className={styles.sectionTitle}>MEDIA</h3>
          <div className={styles.mediaGrid}>
            {entry.media.map((media) => (
              <MediaEmbed key={media.id} media={media} />
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
