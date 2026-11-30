import ContadorRegalos from '../componentes/ContadorRegalos'

function Interactividad() {
  return (
    <div>
      <h2 className="fw-bold mb-3" style={{ color: '#1b263b' }}>
        Lista de Deseos y Galletas
      </h2>
      <p className="text-muted mb-4">
        Interactúa agregando tus regalos deseados o preparando galletas para la llegada de Santa.
      </p>

      <ContadorRegalos />
    </div>
  )
}

export default Interactividad