import CartProvider from "./CartProvider.jsx";
import Products from "./Products.jsx";
import Cart from "./Cart.jsx";

export default function CartUI() {
  return (
    <>
      <CartProvider>
        <Products />
        <Cart />
      </CartProvider>
    </>
  );
}
