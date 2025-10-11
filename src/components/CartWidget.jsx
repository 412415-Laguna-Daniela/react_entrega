import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function CartWidget() {
  const { getTotalQty } = useCart();
  return (
    <Link to="/cart">
      🛒 <span>{getTotalQty()}</span>
    </Link>
  );
}
