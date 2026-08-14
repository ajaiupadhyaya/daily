import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Entry } from '@daily/shared';
import { fetchEntries } from '../api/entries';
import styles from './HomePage.module.css';

export default function HomePage() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    loadEntries();
  }, [page]);

  const loadEntries = async () => {
    try {
      setLoading(true);
      const data = await fetchEntries(page, 20);
      setEntries(data.data);
      setTotalPages(data.totalPages);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load entries');
    } finally {
      setLoading(false);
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

  if (loading && entries.length === 0) {
    return (
      <div className={styles.loading}>
        <div className={styles.loadingText}>LOADING...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.error}>
        <p>{error}</p>
        <button onClick={loadEntries} className={styles.retryButton}>
          RETRY
        </button>
      </div>
    );
  }

  if (entries.length === 0) {
    return (
      <div className={styles.empty}>
        <p>No entries yet.</p>
        <Link to="/create" className={styles.createLink}>
          Create your first entry →
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        {entries.map((entry) => (
          <Link
            key={entry.id}
            to={`/entry/${entry.id}`}
            className={styles.entryCard}
          >
            {entry.images.length > 0 && (
              <div className={styles.imageContainer}>
                <img
                  src={entry.images[0].url}
                  alt={entry.images[0].caption || 'Entry image'}
                  className={styles.image}
                />
              </div>
            )}
            <div className={styles.cardContent}>
              <time className={styles.date}>{formatDate(entry.date)}</time>
              {entry.title && <h2 className={styles.title}>{entry.title}</h2>}
              {entry.content && (
                <p className={styles.excerpt}>
                  {entry.content.substring(0, 150)}
                  {entry.content.length > 150 && '...'}
                </p>
              )}
            </div>
          </Link>
        ))}
      </div>

      {totalPages > 1 && (
        <div className={styles.pagination}>
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className={styles.paginationButton}
          >
            ← PREV
          </button>
          <span className={styles.pageInfo}>
            {page} / {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className={styles.paginationButton}
          >
            NEXT →
          </button>
        </div>
      )}
    </div>
  );
}
