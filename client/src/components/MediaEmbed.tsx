import { EntryMedia } from '@daily/shared';
import styles from './MediaEmbed.module.css';

interface MediaEmbedProps {
  media: EntryMedia;
}

export default function MediaEmbed({ media }: MediaEmbedProps) {
  const renderEmbed = () => {
    switch (media.type) {
      case 'tweet':
        return (
          <div className={styles.embed}>
            <a
              href={media.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              <div className={styles.linkIcon}>🐦</div>
              <div className={styles.linkContent}>
                <div className={styles.linkTitle}>
                  {media.title || 'Tweet'}
                </div>
                <div className={styles.linkUrl}>{media.url}</div>
              </div>
            </a>
          </div>
        );

      case 'tiktok':
        return (
          <div className={styles.embed}>
            <a
              href={media.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              <div className={styles.linkIcon}>🎵</div>
              <div className={styles.linkContent}>
                <div className={styles.linkTitle}>
                  {media.title || 'TikTok'}
                </div>
                <div className={styles.linkUrl}>{media.url}</div>
              </div>
            </a>
          </div>
        );

      case 'youtube':
        // Extract video ID from URL
        const videoId = extractYouTubeId(media.url);
        if (videoId) {
          return (
            <div className={styles.videoEmbed}>
              <iframe
                src={`https://www.youtube.com/embed/${videoId}`}
                title={media.title || 'YouTube video'}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className={styles.iframe}
              />
            </div>
          );
        }
        return renderLinkFallback();

      case 'link':
      default:
        return renderLinkFallback();
    }
  };

  const renderLinkFallback = () => (
    <div className={styles.embed}>
      <a
        href={media.url}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.link}
      >
        <div className={styles.linkIcon}>🔗</div>
        <div className={styles.linkContent}>
          <div className={styles.linkTitle}>
            {media.title || 'Link'}
          </div>
          <div className={styles.linkUrl}>{media.url}</div>
          {media.description && (
            <div className={styles.linkDescription}>{media.description}</div>
          )}
        </div>
      </a>
    </div>
  );

  return <div className={styles.container}>{renderEmbed()}</div>;
}

function extractYouTubeId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/,
    /youtube\.com\/embed\/([^&\n?#]+)/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) {
      return match[1];
    }
  }

  return null;
}
