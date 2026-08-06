import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../i18n/LanguageContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { X, Check, Minus, Plus } from './icons.jsx';

export default function CartDrawer() {
  const { t, lang } = useLang();
  const {
    items,
    remove,
    changeQty,
    count,
    open,
    setOpen,
    subtotal,
    ordered,
    placeOrder,
    resetOrder
  } = useCart();

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open);
    return () => document.body.classList.remove('no-scroll');
  }, [open]);

  const close = () => {
    setOpen(false);
    if (ordered) setTimeout(resetOrder, 500);
  };

  return (
    <>
      <div className={`drawer-backdrop ${open ? 'open' : ''}`} onClick={close} />
      <aside className={`drawer ${open ? 'open' : ''}`}>
        <div className="drawer-head">
          <h2>
            {t.cart.title} <span className="drawer-count">({count})</span>
          </h2>
          <button className="drawer-close" onClick={close}><X size={22} /></button>
        </div>

        {ordered ? (
          <div className="drawer-empty">
            <span className="order-ok"><Check size={44} strokeWidth={3} /></span>
            <h3>{t.cart.orderPlaced}</h3>
            <p>{t.cart.orderThanks}</p>
            <button className="btn btn-solid" onClick={close}>
              {t.cart.orderContinue}
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="drawer-empty">
            <p>{t.cart.empty}</p>
            <Link to="/" className="btn btn-solid" onClick={() => setOpen(false)}>
              {t.cart.emptyCta}
            </Link>
          </div>
        ) : (
          <>
            <ul className="drawer-list">
              {items.map((i) => (
                <li key={`${i.id}-${i.size}`} className="drawer-item">
                  <Link to={`/product/${i.id}`} onClick={() => setOpen(false)}>
                    <img src={i.image} alt={lang === 'ar' ? i.name_ar : i.name_en} />
                  </Link>
                  <div className="drawer-info">
                    <p className="drawer-name">
                      {lang === 'ar' ? i.name_ar : i.name_en}
                    </p>
                    <p className="drawer-meta">
                      {t.product.sizeGuide}: {i.size} · ${i.price}
                    </p>
                    <div className="drawer-controls">
                      <div className="qty">
                        <button onClick={() => changeQty(i.id, i.size, -1)}><Minus size={14} /></button>
                        <span>{i.qty}</span>
                        <button onClick={() => changeQty(i.id, i.size, 1)}><Plus size={14} /></button>
                      </div>
                      <button className="remove" onClick={() => remove(i.id, i.size)}>
                        {t.cart.remove}
                      </button>
                    </div>
                  </div>
                  <p className="drawer-total">${(i.price * i.qty).toFixed(2)}</p>
                </li>
              ))}
            </ul>
            <div className="drawer-foot">
              <div className="subtotal">
                <span>{t.cart.subtotal}</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <button className="btn btn-solid btn-block" onClick={placeOrder}>
                {t.cart.checkout}
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}