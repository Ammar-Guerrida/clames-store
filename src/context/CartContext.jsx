import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('clames-cart') || '[]');
    } catch {
      return [];
    }
  });
  const [open, setOpen] = useState(false);
  const [ordered, setOrdered] = useState(false);

  useEffect(() => {
    localStorage.setItem('clames-cart', JSON.stringify(items));
  }, [items]);

  const add = (product, size, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find(
        (i) => i.id === product.id && i.size === size
      );
      if (existing) {
        return prev.map((i) =>
          i.id === product.id && i.size === size
            ? { ...i, qty: i.qty + qty }
            : i
        );
      }
      return [...prev, { id: product.id, size, qty, ...product }];
    });
  };

  const remove = (id, size) =>
    setItems((prev) => prev.filter((i) => !(i.id === id && i.size === size)));

  const changeQty = (id, size, delta) =>
    setItems((prev) =>
      prev
        .map((i) =>
          i.id === id && i.size === size ? { ...i, qty: i.qty + delta } : i
        )
        .filter((i) => i.qty > 0)
    );

  const placeOrder = () => {
    setOrdered(true);
    setItems([]);
  };

  const resetOrder = () => setOrdered(false);

  const count = useMemo(() => items.reduce((n, i) => n + i.qty, 0), [items]);
  const subtotal = useMemo(
    () => items.reduce((s, i) => s + i.price * i.qty, 0),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        add,
        remove,
        changeQty,
        count,
        subtotal,
        open,
        setOpen,
        ordered,
        placeOrder,
        resetOrder
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}