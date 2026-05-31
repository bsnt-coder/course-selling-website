import { createContext, useState, useEffect, useCallback, useMemo } from "react";
import toast from "react-hot-toast";

export const CartContext = createContext(null);

const STORAGE_KEY = "codecart_cart";

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addToCart = useCallback(
    (course) => {
      if (items.some((c) => c.id === course.id)) {
        toast("Already in cart", { icon: "🛒" });
        return;
      }
      setItems((prev) => [...prev, course]);
      toast.success(`${course.title} added to cart`);
    },
    [items]
  );

  const removeFromCart = useCallback((id) => {
    setItems((prev) => prev.filter((c) => c.id !== id));
    toast.success("Removed from cart");
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const isInCart = useCallback((id) => items.some((c) => c.id === id), [items]);

  const total = useMemo(() => items.reduce((sum, c) => sum + c.price, 0), [items]);
  const originalTotal = useMemo(
    () => items.reduce((sum, c) => sum + (c.originalPrice || c.price), 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      addToCart,
      removeFromCart,
      clearCart,
      isInCart,
      total,
      originalTotal,
      count: items.length,
    }),
    [items, addToCart, removeFromCart, clearCart, isInCart, total, originalTotal]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
