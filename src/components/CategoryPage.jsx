import { useState } from 'react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { byCategory } from '../data/products.js';
import ProductCard from './ProductCard.jsx';
import Reveal from './Reveal.jsx';
import { heroImages } from '../data/products.js';

export default function CategoryPage({ category, title, text }) {
  const { t, lang } = useLang();
  const [season, setSeason] = useState('all');
  const [sort, setSort] = useState('featured');

  let items = byCategory(category).filter(
    (p) => season === 'all' || p.season === season
  );

  if (sort === 'priceLow') items = [...items].sort((a, b) => a.price - b.price);
  if (sort === 'priceHigh') items = [...items].sort((a, b) => b.price - a.price);
  if (sort === 'name')
    items = [...items].sort((a, b) =>
      (lang === 'ar' ? a.name_ar : a.name_en).localeCompare(
        lang === 'ar' ? b.name_ar : b.name_en
      )
    );

  return (
    <div>
      <section className="page-hero">
        <img src={heroImages.categoryHero} alt={title} className="hero-bg" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1>{title}</h1>
          <p>{text}</p>
        </div>
      </section>

      <section className="section">
        <div className="toolbar">
          <div className="tabs">
            {[
              { key: 'all', label: t.common.all },
              { key: 'summer', label: t.nav.summer },
              { key: 'winter', label: t.nav.winter }
            ].map((s) => (
              <button
                key={s.key}
                className={season === s.key ? 'tab active' : 'tab'}
                onClick={() => setSeason(s.key)}
              >
                {s.label}
              </button>
            ))}
          </div>
          <label className="sort">
            <span>{t.sort.label}</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="featured">{t.sort.featured}</option>
              <option value="priceLow">{t.sort.priceLow}</option>
              <option value="priceHigh">{t.sort.priceHigh}</option>
              <option value="name">{t.sort.name}</option>
            </select>
          </label>
        </div>

        {items.length === 0 ? (
          <p className="empty-note">{t.season[`${season}Text`]}</p>
        ) : (
          <div className="grid">
            {items.map((p, i) => (
              <Reveal key={p.id} delay={(i % 4) * 80}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}