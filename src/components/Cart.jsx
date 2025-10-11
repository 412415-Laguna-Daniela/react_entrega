import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cartItems, removeItem, getTotalPrice } = useCart();
  if (cartItems.length === 0) return <p>Carrito vacío</p>;

  return (
    <div>
      {cartItems.map(item => (
        <div key={item.id}>
          <h4>{item.name}</h4>
          <p>{item.qty} x ${item.price} = ${item.qty * item.price}</p>
          <button onClick={() => removeItem(item.id)}>Eliminar</button>
        </div>
      ))}
      <h3>Total: ${getTotalPrice()}</h3>
      <Link to="/checkout"><button>Finalizar compra</button></Link>
    </div>
  );
}
