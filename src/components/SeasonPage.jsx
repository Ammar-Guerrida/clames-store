import { useLang } from '../i18n/LanguageContext.jsx';
import { bySeason } from '../data/products.js';
import ProductCard from './ProductCard.jsx';
import Reveal from './Reveal.jsx';
import { heroImages } from '../data/products.js';

export default function SeasonPage({ season }) {
  const { t } = useLang();
  const items = bySeason(season);
  const isSummer = season === 'summer';

  return (
    <div>
      <section className="page-hero">
        <img
          src={isSummer ? heroImages.summer : heroImages.winter}
          alt=""
          className="hero-bg"
        />
        <div className="hero-overlay" />
        <div className="hero-content">
          <span className="hero-kicker">
            {isSummer ? t.season.stayCool : t.season.stayWarm}
          </span>
          <h1>{isSummer ? t.season.summerTitle : t.season.winterTitle}</h1>
          <p>{isSummer ? t.season.summerText : t.season.winterText}</p>
        </div>
      </section>

      <section className="section">
        <div className="grid">
          {items.map((p, i) => (
            <Reveal key={p.id} delay={(i % 4) * 90}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}