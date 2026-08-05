import CategoryPage from '../components/CategoryPage.jsx';
import { useLang } from '../i18n/LanguageContext.jsx';

export default function Men() {
  const { t } = useLang();
  return <CategoryPage category="men" title={t.cat.menTitle} text={t.cat.menText} />;
}