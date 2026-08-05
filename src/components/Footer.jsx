import { Link } from 'react-router-dom';
import { useLang } from '../i18n/LanguageContext.jsx';

export default function Footer() {
  const { t } = useLang();
  const quick = [
    { to: '/', label: t.nav.home },
    { to: '/contact', label: t.nav.contact }
  ];
  const cats = [
    { to: '/men', label: t.nav.men },
    { to: '/women', label: t.nav.women },
    { to: '/kids', label: t.nav.kids }
  ];
  const seasons = [
    { to: '/summer', label: t.nav.summer },
    { to: '/winter', label: t.nav.winter }
  ];

  const Col = ({ title, items }) => (
    <div className="footer-col">
      <h4>{title}</h4>
      <ul>
        {items.map((i) => (
          <li key={i.to}>
            <Link to={i.to}>{i.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-about">
          <h3>{t.brand}</h3>
          <p>{t.footer.about}</p>
        </div>
        <Col title={t.footer.quickLinks} items={quick} />
        <Col title={t.footer.categories} items={cats} />
        <Col title={t.footer.seasons} items={seasons} />
        <div className="footer-col">
          <h4>{t.footer.contact}</h4>
          <p className="footer-info">{t.contact.address}</p>
          <p className="footer-info">{t.contact.phone}</p>
          <p className="footer-info">{t.contact.hours}</p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {t.brand}. {t.footer.rights}</span>
        <span>{t.footer.madeWith}</span>
      </div>
    </footer>
  );
}