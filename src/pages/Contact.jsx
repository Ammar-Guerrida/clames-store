import { useState } from 'react';
import { useLang } from '../i18n/LanguageContext.jsx';
import Reveal from '../components/Reveal.jsx';

export default function Contact() {
  const { t } = useLang();
  const [sent, setSent] = useState(false);

  return (
    <div>
      <section className="page-header">
        <span className="page-header-rule" />
        <h1>{t.contact.title}</h1>
        <p>{t.contact.text}</p>
      </section>

      <section className="section contact-section">
        <div className="contact-grid">
          <Reveal>
            <form
              className="contact-form"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <label>
                <span>{t.contact.name}</span>
                <input type="text" required placeholder={t.contact.name} />
              </label>
              <label>
                <span>{t.contact.email}</span>
                <input type="email" required placeholder={t.contact.email} />
              </label>
              <label>
                <span>{t.contact.message}</span>
                <textarea rows={5} required placeholder={t.contact.message} />
              </label>
              {sent && <p className="newsletter-ok">{t.contact.success}</p>}
              <button type="submit" className="btn btn-solid">
                {t.contact.send}
              </button>
            </form>
          </Reveal>

          <Reveal delay={120}>
            <div className="contact-info">
              <h3>{t.contact.infoTitle}</h3>
              <p className="footer-info">{t.contact.address}</p>
              <p className="footer-info">{t.contact.phone}</p>
              <p className="footer-info">{t.contact.hours}</p>
              <div className="map-placeholder">{t.contact.infoTitle}</div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}