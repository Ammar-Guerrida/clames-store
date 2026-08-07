import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useLang } from '../i18n/LanguageContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import SearchBar from './SearchBar.jsx';
import { Sun, Moon, Heart, ShoppingCart, Menu, X, Globe } from './icons.jsx';

export default function Navbar() {
  const { t, toggle } = useLang();
  const { theme, toggle: toggleTheme } = useTheme();
  const { count, setOpen: setCartOpen } = useCart();
  const { count: wishCount, setOpen: setWishOpen } = useWishlist();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { to: '/', label: t.nav.home },
    { to: '/men', label: t.nav.men },
    { to: '/women', label: t.nav.women },
    { to: '/kids', label: t.nav.kids },
    { to: '/summer', label: t.nav.summer },
    { to: '/winter', label: t.nav.winter },
    { to: '/contact', label: t.nav.contact }
  ];

  const close = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.body.classList.add('no-scroll');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('no-scroll');
    };
  }, [menuOpen]);

  const openWishlist = () => {
    setWishOpen(true);
    close();
  };

  const openCart = () => {
    setCartOpen(true);
    close();
  };

  return (
    <header className="navbar">
      <nav className="nav-inner">
        <Link to="/" className="brand" onClick={close}>
          {t.brand}
          <span className="brand-sub" />
        </Link>

        <ul className="nav-links">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end className={({ isActive }) => (isActive ? 'active' : '')}>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <SearchBar />
          <button className="util-toggle" onClick={toggle} aria-label={t.lang.label}>
            <Globe size={20} />
          </button>
          <button
            className="util-toggle theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.theme.light : t.theme.dark}
          >
            {theme === 'dark' ? <Sun size={20} className="i-sun" /> : <Moon size={20} className="i-moon" />}
          </button>
          <button className="cart-btn" onClick={openWishlist} aria-label={t.wishlist.title}>
            <Heart size={20} className="i-heart" /><span className={`badge wish ${wishCount > 0 ? 'show' : ''}`}>{wishCount}</span>
          </button>
          <button className="cart-btn" onClick={openCart} aria-label={t.cart.title}>
            <ShoppingCart size={20} className="i-cart" /><span className={`badge ${count > 0 ? 'show' : ''}`}>{count}</span>
          </button>
          <button
            className="hamburger"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <div
        className={`menu-backdrop${menuOpen ? ' open' : ''}`}
        onClick={close}
        aria-hidden={!menuOpen}
      />

      <div
        className={`mobile-menu ${menuOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!menuOpen}
      >
        <div className="mobile-menu-head">
          <span className="mobile-menu-title">{t.nav.menu}</span>
          <button className="mobile-menu-close" onClick={close} aria-label={t.nav.close}>
            <X size={22} />
          </button>
        </div>
        <ul className="mobile-links">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end
                className={({ isActive }) => (isActive ? 'active' : '')}
                onClick={close}
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="mobile-icons">
          <SearchBar />
          <button className="cart-btn" onClick={openWishlist} aria-label={t.wishlist.title}>
            <Heart size={20} className="i-heart" /><span className={`badge wish ${wishCount > 0 ? 'show' : ''}`}>{wishCount}</span>
          </button>
          <button className="cart-btn" onClick={openCart} aria-label={t.cart.title}>
            <ShoppingCart size={20} className="i-cart" /><span className={`badge ${count > 0 ? 'show' : ''}`}>{count}</span>
          </button>
        </div>
      </div>

      <div className="promo-bar">{t.common.freeShipping}</div>
    </header>
  );
}