import { useContext } from "react";
import { CartContext } from "./CartProvider.jsx";

export default function Cart(){
    const {cart,setCart,total}=useContext(CartContext);

    function RemoveItem(prod){
      setCart((prev)=>{
      if(prod.count===1){
        return prev.filter(item=>item.id!=prod.id)
      }else{
        return prev.map((item) =>
          item.id === prod.id ? { ...item, count: item.count - 1 } : item,
        );
      }})
    }

    return(
      <>
      {cart.map((prod) => (
        <div className="product-card" key={prod.id}>
          <h5>{prod.id}</h5>
          <h5>{prod.name}</h5>
          <h5>{prod.price}</h5>
          <h5>x {prod.count}</h5>
          <button onClick={() => RemoveItem(prod)}>- {prod.name}</button>
        </div>
      ))}
      <h1>total: {total}</h1>
      </>
    )
}