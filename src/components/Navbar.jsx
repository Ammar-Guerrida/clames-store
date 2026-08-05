import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useLang } from '../i18n/LanguageContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import SearchBar from './SearchBar.jsx';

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
            {t.lang.label}
          </button>
          <button
            className="util-toggle theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.theme.light : t.theme.dark}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <button className="cart-btn" onClick={() => setWishOpen(true)} aria-label={t.wishlist.title}>
            ♥<span className={`badge wish ${wishCount > 0 ? 'show' : ''}`}>{wishCount}</span>
          </button>
          <button className="cart-btn" onClick={() => setCartOpen(true)} aria-label={t.cart.title}>
            🛒<span className={`badge ${count > 0 ? 'show' : ''}`}>{count}</span>
          </button>
          <button
            className="hamburger"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

        <div className={`mobile-toggles ${menuOpen ? 'open' : ''}`}>
          <button className="util-toggle" onClick={toggle}>
            {t.lang.label}
          </button>
          <button className="util-toggle" onClick={toggleTheme}>
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <button
            className="util-toggle"
            onClick={() => {
              setWishOpen(true);
              setMenuOpen(false);
            }}
          >
            ♥{wishCount > 0 ? ` (${wishCount})` : ''}
          </button>
          <button
            className="util-toggle mobile-cart"
            onClick={() => {
              setCartOpen(true);
              setMenuOpen(false);
            }}
          >
            🛒{count > 0 ? ` (${count})` : ''}
          </button>
        </div>

        {menuOpen && (
          <ul className="mobile-menu">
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
        )}
      </nav>
      <div className="promo-bar">{t.common.freeShipping}</div>
    </header>
  );
}