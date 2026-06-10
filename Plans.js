import React from "react";

function Plans() {
  return (
    <div className="plans">
      <h2>Escolha seu Plano</h2>
      <div className="plan-card">
        <h3>Básico</h3>
        <p>Qualidade SD, 1 tela</p>
        <button>Assinar</button>
      </div>
      <div className="plan-card">
        <h3>Padrão</h3>
        <p>Qualidade HD, 2 telas</p>
        <button>Assinar</button>
      </div>
      <div className="plan-card">
        <h3>Premium</h3>
        <p>Qualidade 4K, 4 telas</p>
        <button>Assinar</button>
      </div>
    </div>
  );
}

export default Plans;
