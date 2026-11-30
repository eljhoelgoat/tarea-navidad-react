function Villancicos() {
  return (
    <div>
      <h2 className="fw-bold mb-3" style={{ color: '#1b263b' }}>
        Villancicos y Tradiciones
      </h2>
      <p className="text-muted mb-4">
        La música y las costumbres que unen a las familias cada 24 de diciembre.
      </p>

      <div className="accordion" id="acordeonTradiciones">
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#tradicion1">
              Noche de Paz (Stille Nacht)
            </button>
          </h2>
          <div id="tradicion1" className="accordion-collapse collapse show" data-bs-parent="#acordeonTradiciones">
            <div className="accordion-body">
              Compuesto en Austria en 1818, es uno de los villancicos más interpretados en todo el mundo durante la Misa de Gallo.
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#tradicion2">
              Chocolate Caliente y Panetón
            </button>
          </h2>
          <div id="tradicion2" className="accordion-collapse collapse" data-bs-parent="#acordeonTradiciones">
            <div className="accordion-body">
              En muchos hogares sudamericanos es tradición esperar la medianoche compartiendo una taza de chocolate caliente con panetón.
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#tradicion3">
              El Armado del Pesebre
            </button>
          </h2>
          <div id="tradicion3" className="accordion-collapse collapse" data-bs-parent="#acordeonTradiciones">
            <div className="accordion-body">
              Representar el nacimiento con figuras artesanales es una costumbre que pasa de generación en generación.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Villancicos