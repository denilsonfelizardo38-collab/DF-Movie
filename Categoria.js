import React, { useRef } from "react";

function Categoria({ titulo, filmes, onAssistir }) {
  const carrosselRef = useRef(null);

  const scrollLeft = () => {
    carrosselRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    carrosselRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div className="categoria">
      <h2>{titulo}</h2>
      <div className="carrossel-container">
        <button className="seta esquerda" onClick={scrollLeft}>◀</button>
        <div className="carrossel" ref={carrosselRef}>
          {filmes.map((filme) => (
            <div key={filme._id} className="card">
              <img src={filme.capa} alt={filme.titulo} />
              <p>{filme.titulo}</p>
              <button onClick={() => onAssistir(filme)}>Assistir</button>
            </div>
          ))}
        </div>
        <button className="seta direita" onClick={scrollRight}>▶</button>
      </div>
    </div>
  );
}

export default Categoria;
