import { Link } from "react-router-dom"
import { Instagram, Facebook, Twitter } from "lucide-react"

/**
 * Navbar de la Landing Page (Home)
 */
function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="logo-container">
        <img
          src="/logo_empresa_letra_v1.png"
          alt="SportClub Logo"
          className="logo-img"
          onError={(e) => { e.target.style.display = "none" }}
        />
      </Link>

      <nav>
        <ul className="nav-links">
          <li><a href="#inicio">Inicio</a></li>
          <li><a href="#beneficios">Beneficios</a></li>
          <li><a href="#planes">Planes</a></li>
          <li><a href="#sobre-el-club">Sobre el Club</a></li>
          <li><a href="#contacto">Contacto</a></li>
          <li>
            <Link to="/login" className="btn-login">Login</Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
