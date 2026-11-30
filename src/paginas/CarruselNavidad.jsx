function CarruselNavidad() {
  return (
    <div>
      <h2 className="fw-bold mb-3" style={{ color: '#1b263b' }}>
        Postales de Navidad
      </h2>
      <p className="text-muted mb-4">
        Un recorrido visual por los paisajes y decoraciones más emblemáticos de diciembre.
      </p>

      <div id="carruselNavideno" className="carousel slide shadow rounded overflow-hidden" data-bs-ride="carousel">
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#carruselNavideno" data-bs-slide-to="0" className="active"></button>
          <button type="button" data-bs-target="#carruselNavideno" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#carruselNavideno" data-bs-slide-to="2"></button>
        </div>

        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="https://images.unsplash.com/photo-1482517967863-00e15c9b44be?w=1000&q=80"
              className="d-block w-100"
              alt="Decoración navideña"
              style={{ height: '380px', objectFit: 'cover' }}
            />
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-2">
              <h5>Noche de Paz</h5>
              <p>El brillo de las esferas anuncia el inicio de las celebraciones.</p>
            </div>
          </div>

          <div className="carousel-item">
            <img
              src="https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=1000&q=80"
              className="d-block w-100"
              alt="Regalos bajo el árbol"
              style={{ height: '380px', objectFit: 'cover' }}
            />
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-2">
              <h5>Sorpresas de Medianoche</h5>
              <p>La ilusión de abrir regalos junto a toda la familia.</p>
            </div>
          </div>

          <div className="carousel-item">
            <img
              src="/pixel-art-christmas-landscape-with-house-mountains-pine-forest-christmas-tree-snowman-background-for-8bit-game-vector.jpg"
              className="d-block w-100"
              alt="Villa nevada"
              style={{ height: '380px', objectFit: 'cover' }}
            />
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-2">
              <h5>Paisajes de Invierno</h5>
              <p>Cabañas iluminadas en medio del bosque invernal.</p>
            </div>
          </div>
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#carruselNavideno" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carruselNavideno" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>
    </div>
  )
}

export default CarruselNavidad