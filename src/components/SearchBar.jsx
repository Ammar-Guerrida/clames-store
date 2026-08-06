import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../i18n/LanguageContext.jsx';
import { products } from '../data/products.js';
import { Search } from './icons.jsx';

export default function SearchBar() {
  const { t, lang } = useLang();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const ref = useRef(null);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return [];
    return products
      .filter((p) =>
        (lang === 'ar' ? p.name_ar : p.name_en).toLowerCase().includes(term)
      )
      .slice(0, 8);
  }, [q, lang]);

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div className="search" ref={ref}>
      <button
        className={`search-toggle ${open ? 'active' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-label={t.search.placeholder}
      >
        <Search size={20} />
      </button>
      {open && (
        <div className="search-panel">
          <input
            autoFocus
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t.search.placeholder}
            className="search-input"
          />
          {q.trim() === '' ? (
            <p className="search-hint">{t.search.placeholder}</p>
          ) : results.length === 0 ? (
            <p className="search-none">{t.search.noResults}</p>
          ) : (
            <ul className="search-results">
              {results.map((p) => (
                <li key={p.id}>
                  <Link to={`/product/${p.id}`} onClick={() => setOpen(false)}>
                    <img src={p.image} alt={lang === 'ar' ? p.name_ar : p.name_en} />
                    <div>
                      <strong>{lang === 'ar' ? p.name_ar : p.name_en}</strong>
                      <span>${p.price}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}