import { Link } from 'react-router-dom';
import { useLang } from '../i18n/LanguageContext.jsx';
import { bySeason } from '../data/products.js';
import ProductCard from './ProductCard.jsx';
import Reveal from './Reveal.jsx';
import { ArrowRight } from './icons.jsx';

export default function Featured() {
  const { t } = useLang();
  const summer = bySeason('summer').slice(0, 4);
  const winter = bySeason('winter').slice(0, 4);

  const Block = ({ season, title, to, label }) => (
    <div className="feature-block">
      <Reveal>
        <div className="feature-head">
          <h3>{title}</h3>
          <Link to={to} className="view-all">
            {label} <ArrowRight size={16} />
          </Link>
        </div>
      </Reveal>
      <div className="grid">
        {season.map((p, i) => (
          <Reveal key={p.id} delay={(i % 4) * 90}>
            <ProductCard product={p} />
          </Reveal>
        ))}
      </div>
    </div>
  );

  return (
    <section className="section">
      <Reveal>
        <div className="section-head">
          <h2>{t.home.collectionsTitle}</h2>
          <p>{t.home.collectionsText}</p>
        </div>
      </Reveal>
      <Block
        season={summer}
        title={t.common.featuredSummer}
        to="/summer"
        label={t.common.viewSummer}
      />
      <Block
        season={winter}
        title={t.common.featuredWinter}
        to="/winter"
        label={t.common.viewWinter}
      />
    </section>
  );
}