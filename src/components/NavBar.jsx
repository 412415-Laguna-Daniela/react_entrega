import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import logo from "../public/logo.png"; // o from /public

function NavBar() {
  const { getTotalQty } = useCart();
  return (
    <nav>
      <Link to="/"><img src="/logo.png" alt="logo" style={{height:50}}/></Link>
      <Link to="/">Inicio</Link>
      <Link to="/category/ropa">Ropa</Link>
      <Link to="/category/accesorios">Accesorios</Link>
      <Link to="/cart">Carrito ({getTotalQty()})</Link>
    </nav>
  );
}
export default NavBar;
