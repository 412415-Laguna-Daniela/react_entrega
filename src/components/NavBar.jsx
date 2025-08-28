import CartWidget from "./CartWidget";
import logo from "../imagenes/logo_pagina_web-removebg-preview.png";

function NavBar() {
  return (
    <nav style={{display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1rem", backgroundColor: "#d685b3ff"}}>
      {/* Logo */}
      <img src={logo} alt="Little Bunny" style={{ height: "50px" }} />

      {/* Links */}
      <ul style={{display: "flex", listStyle: "none", gap: "1rem"}}>
        <li><a href="#">Inicio</a></li>
        <li><a href="#">Ropa</a></li>
        <li><a href="#">Accesorios</a></li>
        <li><a href="#">Ofertas</a></li>
      </ul>

      {/* Carrito */}
      <CartWidget />
    </nav>
  );
}

export default NavBar;
