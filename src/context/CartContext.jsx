import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export default function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]); 

  const addItem = (product, quantity) => {
    setCartItems(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) {
        return prev.map(i => i.id === product.id ? {...i, qty: Math.min(i.qty + quantity, product.stock)} : i);
      }
      return [...prev, { ...product, qty: Math.min(quantity, product.stock) }];
    });
  };

  const removeItem = (id) => setCartItems(prev => prev.filter(i => i.id !== id));

  const clearCart = () => setCartItems([]);

  const getTotalQty = () => cartItems.reduce((s, i) => s + i.qty, 0);

  const getTotalPrice = () => cartItems.reduce((s, i) => s + i.qty * i.price, 0);

  return (
    <CartContext.Provider value={{ cartItems, addItem, removeItem, clearCart, getTotalQty, getTotalPrice }}>
      {children}
    </CartContext.Provider>
  );
}
