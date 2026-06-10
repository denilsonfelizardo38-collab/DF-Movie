import React from "react";

function Player({ url, titulo }) {
  return (
    <div className="player">
      <h2>{titulo}</h2>
      <video controls width="100%">
        <source src={url} type="video/mp4" />
        Seu navegador não suporta vídeo HTML5.
      </video>
    </div>
  );
}

export default Player;
