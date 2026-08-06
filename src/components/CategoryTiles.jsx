import { Link } from 'react-router-dom';
import { useLang } from '../i18n/LanguageContext.jsx';
import { byCategory } from '../data/products.js';
import Reveal from './Reveal.jsx';
import { ArrowRight } from './icons.jsx';

export default function CategoryTiles() {
  const { t } = useLang();
  const cats = [
    { key: 'men', to: '/men', title: t.cat.menTitle, text: t.cat.menText },
    { key: 'women', to: '/women', title: t.cat.womenTitle, text: t.cat.womenText },
    { key: 'kids', to: '/kids', title: t.cat.kidsTitle, text: t.cat.kidsText }
  ];

  return (
    <section className="section">
      <Reveal>
        <div className="section-head">
          <h2>{t.home.categoriesTitle}</h2>
          <p>{t.home.categoriesText}</p>
        </div>
      </Reveal>
      <div className="tiles">
        {cats.map((c, i) => (
          <Reveal key={c.key} delay={i * 100}>
            <Link to={c.to} className="tile">
              <img src={byCategory(c.key)[0].image} alt={c.title} loading="lazy" />
              <div className="tile-body">
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <span className="tile-cta">{t.common.shopNow} <ArrowRight size={14} /></span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}