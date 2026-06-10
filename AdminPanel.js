import React, { useState } from "react";

function AdminPanel() {
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [capa, setCapa] = useState("");
  const [url, setUrl] = useState("");
  const [categoria, setCategoria] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const filme = { titulo, descricao, capa, url, categoria };

    await fetch("http://localhost:5000/filmes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(filme),
    });

    alert("Filme salvo!");
    setTitulo(""); setDescricao(""); setCapa(""); setUrl(""); setCategoria("");
  };

  return (
    <div className="admin-panel">
      <h2>Painel Administrativo</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Título" value={titulo} onChange={(e) => setTitulo(e.target.value)} />
        <textarea placeholder="Descrição" value={descricao} onChange={(e) => setDescricao(e.target.value)} />
        <input type="text" placeholder="URL da capa" value={capa} onChange={(e) => setCapa(e.target.value)} />
        <input type="text" placeholder="URL do vídeo" value={url} onChange={(e) => setUrl(e.target.value)} />
        <input type="text" placeholder="Categoria" value={categoria} onChange={(e) => setCategoria(e.target.value)} />
        <button type="submit">Adicionar Filme</button>
      </form>
    </div>
  );
}

export default AdminPanel;
