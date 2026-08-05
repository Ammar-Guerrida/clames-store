import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [ids, setIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('clames-wishlist') || '[]');
    } catch {
      return [];
    }
  });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('clames-wishlist', JSON.stringify(ids));
  }, [ids]);

  const toggle = (id) =>
    setIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const count = useMemo(() => ids.length, [ids]);

  return (
    <WishlistContext.Provider value={{ ids, toggle, count, open, setOpen }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}