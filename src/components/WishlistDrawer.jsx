import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../i18n/LanguageContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { byId } from '../data/products.js';
import { X, Heart } from './icons.jsx';

export default function WishlistDrawer() {
  const { t, lang } = useLang();
  const { ids, toggle, open, setOpen, count } = useWishlist();
  const { add } = useCart();
  const items = ids.map(byId).filter(Boolean);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open);
    return () => document.body.classList.remove('no-scroll');
  }, [open]);

  return (
    <>
      <div className={`drawer-backdrop ${open ? 'open' : ''}`} onClick={() => setOpen(false)} />
      <aside className={`drawer wishlist-drawer ${open ? 'open' : ''}`}>
        <div className="drawer-head">
          <h2>
            {t.wishlist.title} <span className="drawer-count">({count})</span>
          </h2>
          <button className="drawer-close" onClick={() => setOpen(false)}><X size={22} /></button>
        </div>

        {items.length === 0 ? (
          <div className="drawer-empty">
            <p>{t.wishlist.empty}</p>
            <Link to="/men" className="btn btn-solid" onClick={() => setOpen(false)}>
              {t.wishlist.emptyCta}
            </Link>
          </div>
        ) : (
          <ul className="drawer-list">
            {items.map((p) => (
              <li key={p.id} className="drawer-item">
                <img src={p.image} alt={lang === 'ar' ? p.name_ar : p.name_en} />
                <div className="drawer-info">
                  <Link
                    to={`/product/${p.id}`}
                    onClick={() => setOpen(false)}
                    className="drawer-name"
                  >
                    {lang === 'ar' ? p.name_ar : p.name_en}
                  </Link>
                  <p className="drawer-meta">${p.price}</p>
                  <div className="drawer-controls">
                    <button
                      className="btn btn-solid btn-mini"
                      onClick={() => add(p, t.product.sizes[2])}
                    >
                      {t.common.addToCart}
                    </button>
                    <button className="remove" onClick={() => toggle(p.id)}>
                      {t.cart.remove}
                    </button>
                  </div>
                </div>
                <button className="heart-btn active" onClick={() => toggle(p.id)} aria-label={t.wishlist.title}>
                  <Heart size={18} fill="currentColor" strokeWidth={0} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </aside>
    </>
  );
}