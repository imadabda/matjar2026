import { clamp } from '@/lib/format';
import styles from './RatingStars.module.css';

export function RatingStars({
  rating,
  reviewsCount
}: {
  rating: number;
  reviewsCount: number;
}) {
  const safe = clamp(rating, 0, 5);
  const full = Math.floor(safe);
  const half = safe - full >= 0.5;

  return (
    <div
      className={styles.root}
      aria-label={`דירוג ${safe.toFixed(1)} מתוך 5`}
    >
      <div className={styles.stars} aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => {
          const idx = i + 1;
          const state = idx <= full ? 'full' : idx === full + 1 && half ? 'half' : 'empty';
          return (
            <span key={idx} className={`${styles.star} ${styles[state]}`}>
              ★
            </span>
          );
        })}
      </div>
      <span className={styles.meta}>
        {safe.toFixed(1)} ({reviewsCount.toLocaleString('he-IL')})
      </span>
    </div>
  );
}
