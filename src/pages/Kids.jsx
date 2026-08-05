import CategoryPage from '../components/CategoryPage.jsx';
import { useLang } from '../i18n/LanguageContext.jsx';

export default function Kids() {
  const { t } = useLang();
  return <CategoryPage category="kids" title={t.cat.kidsTitle} text={t.cat.kidsText} />;
}