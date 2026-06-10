import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Meu Streaming</h2>
      <ul className="nav-links">
        <li><Link to="/">Início</Link></li>
        <li><Link to="/plans">Planos</Link></li>
        <li><Link to="/login">Login</Link></li>
        <li><Link to="/register">Registrar</Link></li>
        <li><Link to="/admin">Admin</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
