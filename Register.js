import React from "react";
import "./styles.css";

function Register() {
  return (
    <div className="register">
      <h2>Registrar</h2>
      <form>
        <input type="text" placeholder="Nome completo" />
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Senha" />
        <button type="submit">Criar Conta</button>
      </form>
    </div>
  );
}

export default Register;
