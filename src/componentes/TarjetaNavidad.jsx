function TarjetaNavidad({ imagen, titulo, descripcion }) {
  return (
    <div className="card h-100 shadow-sm border-warning">
      <img
        src={imagen}
        className="card-img-top"
        alt={titulo}
        style={{ height: '210px', objectFit: 'cover' }}
      />
      <div className="card-body">
        <h5 className="card-title fw-bold text-dark">{titulo}</h5>
        <p className="card-text text-secondary">{descripcion}</p>
      </div>
    </div>
  )
}

export default TarjetaNavidad