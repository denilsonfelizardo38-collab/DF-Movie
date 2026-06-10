import React, { useState, useEffect } from "react";
import Player from "./Player";
import Categoria from "./Categoria";

function Home() {
  const [filmes, setFilmes] = useState([]);
  const [filmeSelecionado, setFilmeSelecionado] = useState(null);
  const [busca, setBusca] = useState("");
  const [sugestoes, setSugestoes] = useState([]);

    useEffect(() => {
    fetch("http://localhost:5000/filmes")
      .then((res) => res.json())
      .then((data) => setFilmes(data));
  }, []);

  const handleBusca = (e) => {
    const valor = e.target.value;
    setBusca(valor);
    if (valor.length > 0) {
      const filtrados = filmes.filter((f) =>
        f.titulo.toLowerCase().includes(valor.toLowerCase())
      );
      setSugestoes(filtrados.slice(0, 5));
    } else {
      setSugestoes([]);
    }
  };

  const filmesFiltrados = filmes.filter((f) =>
    f.titulo.toLowerCase().includes(busca.toLowerCase())
  );

  const categorias = filmesFiltrados.reduce((acc, filme) => {
    if (!acc[filme.categoria]) acc[filme.categoria] = [];
    acc[filme.categoria].push(filme);
    return acc;
  }, {});

  const filmeDestaque = filmes.length > 0 ? filmes[0] : null;

  return (
    <div className="home">
      {filmeDestaque && !filmeSelecionado && (
        <div className="hero" style={{ backgroundImage: `url(${filmeDestaque.capa})` }}>
          <div className="hero-content">
            <h1>{filmeDestaque.titulo}</h1>
            <p>{filmeDestaque.descricao}</p>
            <button onClick={() => setFilmeSelecionado(filmeDestaque)}>Assistir</button>
          </div>
        </div>
      )}

      <h2>Catálogo de Filmes</h2>

      <div className="search-container">
        <input
          type="text"
          placeholder="Pesquisar filmes..."
          value={busca}
          onChange={handleBusca}
          className="search-bar"
        />
        {busca && <button className="clear-btn" onClick={() => setBusca("")}>X</button>}
        {sugestoes.length > 0 && (
          <ul className="sugestoes">
            {sugestoes.map((s) => (
              <li key={s._id} onClick={() => setBusca(s.titulo)}>
                {s.titulo}
              </li>
            ))}
          </ul>
        )}
      </div>

      {!filmeSelecionado ? (
        <>
          {Object.keys(categorias).map((cat) => (
            <Categoria
              key={cat}
              titulo={cat}
              filmes={categorias[cat]}
              onAssistir={setFilmeSelecionado}
            />
          ))}
        </>
      ) : (
        <Player url={filmeSelecionado.url} titulo={filmeSelecionado.titulo} />
      )}
    </div>
  );
}

export default Home;
