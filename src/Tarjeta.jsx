import "./Tarjeta.css";

function Tarjeta({ foto, nombre, tipo, descripcion }) {
  return (
    <div className="tarjeta">
      <img src={foto} alt={nombre} />
      <h2>{nombre}</h2>
      <span className="tipo">{tipo}</span>
      <p>{descripcion}</p>
    </div>
  );
}

export default Tarjeta;
