import TarjetaNavidad from '../componentes/TarjetaNavidad'

function Inicio() {
  return (
    <div>
      <h2 className="fw-bold mb-2" style={{ color: '#1b263b' }}>
        BIENVENIDOS A DICIEMBRE MÁGICO
      </h2>
      <p className="text-muted mb-4">
        Descubre el espíritu de las fiestas, luces de invierno y momentos inolvidables en familia.
      </p>

      <div className="row g-4">
        <div className="col-md-4">
          <TarjetaNavidad
            imagen="https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=600&q=80"
            titulo="Luces de Invierno"
            descripcion="Las calles y hogares se iluminan con destellos cálidos que anuncian la llegada de la Navidad."
          />
        </div>

        <div className="col-md-4">
          <TarjetaNavidad
            imagen="https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=600&q=80"
            titulo="Intercambio de Regalos"
            descripcion="Pequeños detalles envueltos con cariño para sorprender a quienes más queremos."
          />
        </div>

        <div className="col-md-4">
          <TarjetaNavidad
            imagen="https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?w=600&q=80"
            titulo="Dulces de Temporada"
            descripcion="Galletas de jengibre, panetón y chocolate caliente para compartir en la mesa."
          />
        </div>
      </div>
    </div>
  )
}

export default Inicio