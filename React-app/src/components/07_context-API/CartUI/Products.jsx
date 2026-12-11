import { useContext } from "react";
import { CartContext } from "./CartProvider.jsx";

export default function Products() {
  const { setCart, products, totalItems } = useContext(CartContext);

  function AddToCart(prod) {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === prod.id);

      if (existing) {
        return prev.map((item) =>
          item.id === prod.id ? { ...item, count: item.count + 1 } : item,
        );
      }

      return [...prev, { ...prod, count: 1 }];
    });
  }

  return (
    <>
      {products.map((prod) => (
        <div className="product-card" key={prod.id}>
          <h5>{prod.id}</h5>
          <h5>{prod.name}</h5>
          <h5>{prod.price}</h5>
          <button onClick={() => AddToCart(prod)}>+ {prod.name}</button>
        </div>
      ))}
      <br />
      <h1>cart: {`${totalItems}`} </h1>
    </>
  );
}
