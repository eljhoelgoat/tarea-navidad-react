function Galeria() {
  const fotos = [
    { url: 'https://images.unsplash.com/photo-1511268011861-691ed210aae8?w=500&q=80', titulo: 'Esferas Doradas' },
    { url: 'https://images.unsplash.com/photo-1543258103-a62bdc069871?w=500&q=80', titulo: 'Corona Navideña' },
    { url: 'https://images.unsplash.com/photo-1512909006721-3d6018887383?w=500&q=80', titulo: 'Regalos Artesanales' },
    { url: 'https://images.unsplash.com/photo-1575540325855-4b5d285a3845?w=500&q=80', titulo: 'Muñeco de Jengibre' },
    { url: '/images.jfif', titulo: 'Velas de Adviento' },
    { url: 'https://images.unsplash.com/photo-1482517967863-00e15c9b44be?w=500&q=80', titulo: 'Árbol Iluminado' },
  ]

  return (
    <div>
      <h2 className="fw-bold mb-3" style={{ color: '#1b263b' }}>
        Galería Festiva
      </h2>
      <p className="text-muted mb-4">
        Colección de 6 fotografías que capturan los detalles más especiales de la época navideña.
      </p>

      <div className="row g-3">
        {fotos.map((foto, index) => (
          <div className="col-sm-6 col-md-4" key={index}>
            <div className="card shadow-sm">
              <img
                src={foto.url}
                alt={foto.titulo}
                className="card-img-top"
                style={{ height: '180px', objectFit: 'cover' }}
              />
              <div className="card-footer text-center bg-white fw-semibold">
                {foto.titulo}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Galeria