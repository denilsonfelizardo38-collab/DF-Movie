import React from "react";
import './styles.css';

function Login() {
  return (
    <div className="login">
      <h2>Entrar</h2>
      <form>
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Senha" />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
