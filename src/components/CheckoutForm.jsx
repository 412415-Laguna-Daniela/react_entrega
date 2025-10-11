import { useState } from "react";
import { useCart } from "../context/CartContext";
import { createOrder } from "../services/productsService";

export default function CheckoutForm() {
  const { cartItems, getTotalPrice, clearCart } = useCart();
  const [buyer, setBuyer] = useState({ name: "", email: "", phone: "" });
  const [orderId, setOrderId] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const order = {
      buyer,
      items: cartItems,
      total: getTotalPrice(),
      createdAt: new Date()
    };
    try {
      const id = await createOrder(order);
      setOrderId(id);
      clearCart();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (orderId) return <div>Compra realizada! Tu id de orden: <strong>{orderId}</strong></div>;

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Nombre" value={buyer.name} onChange={e => setBuyer({...buyer, name: e.target.value})} required />
      <input placeholder="Email" value={buyer.email} onChange={e => setBuyer({...buyer, email: e.target.value})} required />
      <input placeholder="Teléfono" value={buyer.phone} onChange={e => setBuyer({...buyer, phone: e.target.value})} />
      <button type="submit" disabled={loading || cartItems.length === 0}>Confirmar compra</button>
    </form>
  );
}
