import { useLang } from '../i18n/LanguageContext.jsx';

export default function TrustBadges() {
  const { t } = useLang();
  const badges = [
    { icon: '🚚', title: t.trust.shippingTitle, text: t.trust.shippingText },
    { icon: '↩️', title: t.trust.returnsTitle, text: t.trust.returnsText },
    { icon: '🔒', title: t.trust.secureTitle, text: t.trust.secureText }
  ];
  return (
    <section className="trust">
      {badges.map((b) => (
        <div className="trust-item" key={b.title}>
          <span className="trust-icon" aria-hidden="true">{b.icon}</span>
          <div>
            <strong>{b.title}</strong>
            <p>{b.text}</p>
          </div>
        </div>
      ))}
    </section>
  );
}