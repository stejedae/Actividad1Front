import { useState } from "react";
import { CartContext } from "./CartContext";

export function CartProvider({ children }) {
  // Cada elemento: { book, quantity }
  const [items, setItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  const addToCart = (book) => {
    setItems((current) => {
      const existing = current.find((item) => item.book.id === book.id);
      if (!existing) return [...current, { book, quantity: 1 }];
      // No se puede superar el stock disponible
      if (existing.quantity >= book.stock) return current;
      return current.map((item) =>
        item.book.id === book.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    });
    setIsOpen(true);
  };

  const removeFromCart = (bookId) =>
    setItems((current) => current.filter((item) => item.book.id !== bookId));

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.quantity * item.book.price, 0);

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, clearCart, totalItems, totalPrice, isOpen, setIsOpen }}
    >
      {children}
    </CartContext.Provider>
  );
}
