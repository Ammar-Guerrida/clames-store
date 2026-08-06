import { useLang } from '../i18n/LanguageContext.jsx';
import { Truck, RotateCcw, Lock } from './icons.jsx';

export default function TrustBadges() {
  const { t } = useLang();
  const badges = [
    { icon: Truck, title: t.trust.shippingTitle, text: t.trust.shippingText },
    { icon: RotateCcw, title: t.trust.returnsTitle, text: t.trust.returnsText },
    { icon: Lock, title: t.trust.secureTitle, text: t.trust.secureText }
  ];
  return (
    <section className="trust">
      {badges.map((b) => (
        <div className="trust-item" key={b.title}>
          <span className="trust-icon" aria-hidden="true"><b.icon size={28} /></span>
          <div>
            <strong>{b.title}</strong>
            <p>{b.text}</p>
          </div>
        </div>
      ))}
    </section>
  );
}