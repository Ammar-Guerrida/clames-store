import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import WishlistDrawer from './components/WishlistDrawer.jsx';
import RouteScrollRestore from './components/RouteScrollRestore.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import Home from './pages/Home.jsx';
import Men from './pages/Men.jsx';
import Women from './pages/Women.jsx';
import Kids from './pages/Kids.jsx';
import Summer from './pages/Summer.jsx';
import Winter from './pages/Winter.jsx';
import Contact from './pages/Contact.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import { useLang } from './i18n/LanguageContext.jsx';

function PageTitle() {
  const { t, lang } = useLang();
  const { pathname } = useLocation();

  useEffect(() => {
    let title = `${t.brand} — ${t.tagline}`;
    if (pathname !== '/') {
      const names = {
        '/men': t.cat.menTitle,
        '/women': t.cat.womenTitle,
        '/kids': t.cat.kidsTitle,
        '/summer': t.season.summerTitle,
        '/winter': t.season.winterTitle,
        '/contact': t.contact.title
      };
      if (names[pathname]) title = `${names[pathname]} | ${t.brand}`;
      else if (pathname.startsWith('/product/')) title = `${t.brand} | ${t.product.addToCart}`;
    }
    document.title = title;
  }, [pathname, t, lang]);

  return null;
}

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/men" element={<Men />} />
          <Route path="/women" element={<Women />} />
          <Route path="/kids" element={<Kids />} />
          <Route path="/summer" element={<Summer />} />
          <Route path="/winter" element={<Winter />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/product/:id" element={<ProductDetail />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer />
      <WishlistDrawer />
      <RouteScrollRestore />
      <ScrollToTop />
      <PageTitle />
    </div>
  );
}

export default App;