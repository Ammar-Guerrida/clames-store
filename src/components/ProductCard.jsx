import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../i18n/LanguageContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import Stars from './Stars.jsx';
import { Heart, Plus, Check } from './icons.jsx';

export default function ProductCard({ product, qty }) {
  const { t, lang } = useLang();
  const { add } = useCart();
  const { ids, toggle } = useWishlist();
  const [size, setSize] = useState(t.product.sizes[2]);
  const [added, setAdded] = useState(false);

  const name = lang === 'ar' ? product.name_ar : product.name_en;
  const wished = ids.includes(product.id);

  const handleAdd = (e) => {
    e.preventDefault();
    add(product, size, qty || 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article className="card">
      <div className="card-img">
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={name} loading="lazy" />
        </Link>
        <span className={`tag tag-${product.season}`}>
          {product.season === 'summer' ? t.nav.summer : t.nav.winter}
        </span>
        <button
          className={`heart-btn ${wished ? 'active' : ''}`}
          onClick={() => toggle(product.id)}
          aria-label={t.wishlist.title}
        >
          {wished ? <Heart size={18} fill="currentColor" strokeWidth={0} /> : <Heart size={18} />}
        </button>
        <button className="quick-add" onClick={handleAdd}>
          {added ? <Check size={16} /> : <Plus size={16} />} {t.product.quickAdd}
        </button>
      </div>
      <div className="card-body">
        <Link to={`/product/${product.id}`} className="card-name">
          {name}
        </Link>
        <div className="card-rating">
          <Stars rating={product.rating} />
          <span className="card-reviews">
            {product.rating} ({product.reviews} {t.common.per})
          </span>
        </div>
        <div className="card-row">
          <p className="card-price">${product.price}</p>
          <label className="size-select">
            <span>{t.product.sizeGuide}</span>
            <select value={size} onChange={(e) => setSize(e.target.value)}>
              {t.product.sizes.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
          <button
            className={`btn ${added ? 'added' : ''}`}
            onClick={handleAdd}
            aria-label={t.common.addToCart}
          >
            {added ? <Check size={16} /> : <Plus size={16} />}
          </button>
        </div>
      </div>
    </article>
  );
}