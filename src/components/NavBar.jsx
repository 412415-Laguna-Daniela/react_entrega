import CartWidget from "./CartWidget";
import { Link } from "react-router-dom";
import logo from "../imagenes/logo_pagina_web-removebg-preview.png";

function NavBar() {
  return (
    <nav style={{display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1rem", backgroundColor: "#d685b3ff"}}>
      {/* Logo */}
      <img src={logo} alt="Little Bunny" style={{ height: "50px" }} />

      {/* Links */}
      <ul style={{display: "flex", listStyle: "none", gap: "1rem"}}>
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/category/ropa">Ropa</Link></li>
        <li><Link to="/category/accesorios">Accesorios</Link></li>
        <li><Link to="/category/calzado">Calzado</Link></li>
      </ul>

      {/* Carrito */}
      <CartWidget />
    </nav>
  );
}

export default NavBar;
