import './RatingStars.css';

export default function RatingStars({ rating, count }: { rating: number; count?: number }) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.5;
  const total = 5;

  return (
    <div className="rating" aria-label={`דירוג ${rating} מתוך 5`}
    >
      <div className="stars" aria-hidden>
        {Array.from({ length: total }).map((_, idx) => {
          const starIndex = idx + 1;
          const filled = starIndex <= full;
          const half = !filled && hasHalf && starIndex === full + 1;
          return (
            <span key={idx} className={filled ? 'star filled' : half ? 'star half' : 'star'}>
              ★
            </span>
          );
        })}
      </div>
      <span className="ratingValue">{rating.toFixed(1)}</span>
      {typeof count === 'number' ? <span className="ratingCount">({count.toLocaleString('he-IL')})</span> : null}
    </div>
  );
}
