export default function Stars({ rating }) {
  const stars = Array.from({ length: 5 }, (_, i) => {
    const v = rating - i;
    return v >= 1 ? '★' : v >= 0.5 ? '⯨' : '☆';
  });
  return (
    <span className="stars" aria-label={`${rating} / 5`}>
      {stars.map((s, i) => (
        <span key={i} className={s === '☆' ? 'star dim' : 'star'}>
          {s}
        </span>
      ))}
    </span>
  );
}