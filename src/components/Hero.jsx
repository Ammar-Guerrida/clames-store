import { Link } from 'react-router-dom';
import { useLang } from '../i18n/LanguageContext.jsx';
import { heroImages } from '../data/products.js';

export default function Hero() {
  const { t } = useLang();
  return (
    <section className="hero">
      <img src={heroImages.hero} alt="" className="hero-bg" />
      <div className="hero-overlay" />
      <div className="hero-content hero-anim">
        <h1>{t.home.heroTitle}</h1>
        <p>{t.home.heroSubtitle}</p>
        <Link to="/men" className="btn btn-solid btn-lg">
          {t.home.heroCta}
        </Link>
      </div>
    </section>
  );
}