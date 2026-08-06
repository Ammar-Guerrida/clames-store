import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLang } from '../i18n/LanguageContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import { byId, products } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';
import Stars from '../components/Stars.jsx';
import Reveal from '../components/Reveal.jsx';
import { Heart, Minus, Plus, ArrowLeft } from '../components/icons.jsx';

export default function ProductDetail() {
  const { id } = useParams();
  const { t, lang } = useLang();
  const { add, setOpen } = useCart();
  const { ids, toggle } = useWishlist();

  const p = byId(id);
  const [size, setSize] = useState(t.product.sizes[2]);
  const [qty, setQty] = useState(1);

  if (!p) {
    return (
      <section className="section not-found">
        <h1>404</h1>
        <p>{t.search.noResults}</p>
        <Link to="/" className="btn btn-solid">{t.product.back}</Link>
      </section>
    );
  }

  const name = lang === 'ar' ? p.name_ar : p.name_en;
  const wished = ids.includes(p.id);
  const related = products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4);

  const addToCart = () => {
    add(p, size, qty);
    setOpen(true);
  };

  return (
    <div>
      <section className="section product-page">
        <Reveal>
          <div className="product-layout">
            <div className="product-media">
              <img src={p.image} alt={name} />
              <span className={`tag tag-${p.season}`}>
                {p.season === 'summer' ? t.nav.summer : t.nav.winter}
              </span>
            </div>

            <div className="product-info">
              <h1>{name}</h1>
              <div className="card-rating">
                <Stars rating={p.rating} />
                <span className="card-reviews">
                  {p.rating} ({p.reviews} {t.common.per})
                </span>
              </div>
              <p className="product-price">${p.price}</p>
              <p className="product-desc">{lang === 'ar' ? p.desc_ar : p.desc_en}</p>

              <div className="product-controls">
                <label className="size-select field">
                  <span>{t.product.sizeGuide}</span>
                  <select value={size} onChange={(e) => setSize(e.target.value)}>
                    {t.product.sizes.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </label>

                <label className="size-select field">
                  <span>{t.common.qty}</span>
                  <div className="qty">
                    <button onClick={() => setQty((q) => Math.max(1, q - 1))}><Minus size={14} /></button>
                    <span>{qty}</span>
                    <button onClick={() => setQty((q) => q + 1)}><Plus size={14} /></button>
                  </div>
                </label>
              </div>

              <div className="product-actions">
                <button className="btn btn-solid btn-lg" onClick={addToCart}>
                  {t.product.addToCart}
                </button>
                <button
                  className={`btn btn-lg ${wished ? 'wished' : ''}`}
                  onClick={() => toggle(p.id)}
                >
                  {wished ? <Heart size={20} fill="currentColor" strokeWidth={0} /> : <Heart size={20} />} {t.wishlist.title}
                </button>
              </div>

              <Link to="/" className="view-all">{t.product.back} <ArrowLeft size={16} /></Link>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="feature-head related-head">
            <h3>{t.product.related}</h3>
          </div>
        </Reveal>
        <div className="grid">
          {related.map((r, i) => (
            <Reveal key={r.id} delay={(i % 4) * 90}>
              <ProductCard product={r} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}