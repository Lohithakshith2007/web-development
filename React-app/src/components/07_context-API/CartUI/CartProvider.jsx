import { useState, createContext } from "react";

export const CartContext = createContext();

export default function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const products = [
    { id: 1, name: "Phone", price: 500 },
    { id: 2, name: "Headphones", price: 200 },
    { id: 3, name: "Charger", price: 100 },
  ];
  const total = cart.reduce((sum, item) => sum + item.price * item.count, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.count, 0);

  return (
    <>
      <CartContext.Provider
        value={{ cart, setCart, products, total, totalItems }}
      >
        {children}
      </CartContext.Provider>
    </>
  );
}
