import CategoryPage from '../components/CategoryPage.jsx';
import { useLang } from '../i18n/LanguageContext.jsx';

export default function Women() {
  const { t } = useLang();
  return <CategoryPage category="women" title={t.cat.womenTitle} text={t.cat.womenText} />;
}