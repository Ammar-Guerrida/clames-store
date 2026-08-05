import { useState } from 'react';
import Hero from '../components/Hero.jsx';
import TrustBadges from '../components/TrustBadges.jsx';
import CategoryTiles from '../components/CategoryTiles.jsx';
import Featured from '../components/Featured.jsx';
import Reveal from '../components/Reveal.jsx';
import { useLang } from '../i18n/LanguageContext.jsx';

export default function Home() {
  const { t } = useLang();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (email.trim()) setSubscribed(true);
  };

  return (
    <div>
      <Hero />
      <TrustBadges />

      <div className="promo-strip">
        <strong>{t.home.promoTitle}</strong>
        <span>{t.home.promoText}</span>
      </div>

      <CategoryTiles />
      <Featured />

      <section className="section newsletter-section">
        <Reveal>
          <div className="newsletter">
            <h2>{t.common.newsletterTitle}</h2>
            <p>{t.common.newsletterText}</p>
            {subscribed ? (
              <p className="newsletter-ok">{t.common.subscribed}</p>
            ) : (
              <form className="newsletter-form" onSubmit={submit}>
                <input
                  type="email"
                  required
                  placeholder={t.common.newsletterPlaceholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" className="btn btn-solid">
                  {t.common.subscribe}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </section>
    </div>
  );
}