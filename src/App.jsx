import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import Inicio from './paginas/Inicio'
import CarruselNavidad from './paginas/CarruselNavidad'
import Galeria from './paginas/Galeria'
import Interactividad from './paginas/Interactividad'
import Villancicos from './paginas/Villancicos'

function App() {
  return (
    <BrowserRouter>
      <div className="contenedor-principal">
        {/* 1. SECCIÓN DE TÍTULOS */}
        <header className="seccion-titulo">
          <h1>Diciembre Mágico</h1>
          <p className="mb-0 text-warning">Celebrando el espíritu de la Navidad</p>
        </header>

       
        <nav className="seccion-menu">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? 'enlace-menu activo' : 'enlace-menu')}
          >
            Inicio
          </NavLink>
          <NavLink
            to="/carrusel"
            className={({ isActive }) => (isActive ? 'enlace-menu activo' : 'enlace-menu')}
          >
            Carrusel
          </NavLink>
          <NavLink
            to="/galeria"
            className={({ isActive }) => (isActive ? 'enlace-menu activo' : 'enlace-menu')}
          >
            Galería
          </NavLink>
          <NavLink
            to="/deseos"
            className={({ isActive }) => (isActive ? 'enlace-menu activo' : 'enlace-menu')}
          >
            Lista de Deseos
          </NavLink>
          <NavLink
            to="/tradiciones"
            className={({ isActive }) => (isActive ? 'enlace-menu activo' : 'enlace-menu')}
          >
            Tradiciones
          </NavLink>
        </nav>

        
        <div className="cuerpo-sitio">
          <main className="seccion-contenido">
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/carrusel" element={<CarruselNavidad />} />
              <Route path="/galeria" element={<Galeria />} />
              <Route path="/deseos" element={<Interactividad />} />
              <Route path="/tradiciones" element={<Villancicos />} />
            </Routes>
          </main>

          <aside className="seccion-redes">
            <h4>Redes Sociales</h4>
            <p className="text-muted small">
              Síguenos para más espíritu navideño:
            </p>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="boton-red">
              Facebook Navideño
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="boton-red">
              Instagram Invernal
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="boton-red">
              YouTube 
            </a>
          </aside>
        </div>

        {/* 4. SECCIÓN DE FOOTER CON TU NOMBRE COMPLETO */}
        <footer className="seccion-footer">
           Por: <strong>Jhoel Iver Morales Escalante</strong> - 2026
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App