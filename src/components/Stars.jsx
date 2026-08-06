import { Star, StarHalf } from './icons.jsx';

export default function Stars({ rating }) {
  const stars = Array.from({ length: 5 }, (_, i) => {
    const v = rating - i;
    return v >= 1 ? 'full' : v >= 0.5 ? 'half' : 'empty';
  });
  return (
    <span className="stars" aria-label={`${rating} / 5`}>
      {stars.map((s, i) =>
        s === 'full' ? (
          <span key={i} className="star">
            <Star size={14} fill="currentColor" strokeWidth={0} />
          </span>
        ) : s === 'half' ? (
          <span key={i} className="star">
            <StarHalf size={14} fill="currentColor" />
          </span>
        ) : (
          <span key={i} className="star dim">
            <Star size={14} />
          </span>
        )
      )}
    </span>
  );
}