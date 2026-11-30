import { useState } from 'react'

function ContadorRegalos() {
  const [deseos, setDeseos] = useState([
    'Un suéter navideño tejido',
    'Chocolate caliente con malvaviscos',
    'Un juego de mesa para Nochebuena'
  ])
  const [nuevoDeseo, setNuevoDeseo] = useState('')
  const [galletas, setGalletas] = useState(0)

  const agregarDeseo = (e) => {
    e.preventDefault()
    if (nuevoDeseo.trim() === '') return
    setDeseos([...deseos, nuevoDeseo])
    setNuevoDeseo('')
  }

  const eliminarDeseo = (indiceBorrar) => {
    setDeseos(deseos.filter((_, indice) => indice !== indiceBorrar))
  }

  return (
    <div className="p-4 border rounded bg-light">
      <h4 className="mb-3 fw-bold" style={{ color: '#1b263b' }}>
        Preparativos para Santa Claus
      </h4>

      {/* Estado 1: Contador de galletas */}
      <div className="mb-4 p-3 bg-white rounded border">
        <p className="mb-2 fw-semibold">
          Galletas horneadas para Santa: <span className="badge bg-danger fs-6">{galletas}</span>
        </p>
        <button
          className="btn btn-sm btn-success me-2"
          onClick={() => setGalletas(galletas + 1)}
        >
          + Hornear galleta
        </button>
        <button
          className="btn btn-sm btn-outline-secondary"
          onClick={() => setGalletas(0)}
        >
          Reiniciar bandeja
        </button>
      </div>

      {/* Estado 2: Lista dinámica de deseos */}
      <form onSubmit={agregarDeseo} className="d-flex gap-2 mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Escribe un deseo navideño..."
          value={nuevoDeseo}
          onChange={(e) => setNuevoDeseo(e.target.value)}
        />
        <button type="submit" className="btn btn-warning fw-bold">
          Agregar
        </button>
      </form>

      <ul className="list-group">
        {deseos.map((item, index) => (
          <li
            key={index}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <span> {item}</span>
            <button
              className="btn btn-sm btn-outline-danger"
              onClick={() => eliminarDeseo(index)}
            >
              Quitar
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ContadorRegalos