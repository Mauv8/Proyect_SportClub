import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import {
  LayoutDashboard, Users, Calendar, Dumbbell,
  DoorOpen, BookOpen, Award, LogOut, ChevronDown, User
} from "lucide-react"

/**
 * Config de menú por rol
 */
const menuByRole = {
  admin: [
    { icon: <LayoutDashboard size={20} />, label: "Dashboard",    to: "/admin/dashboard" },
    { icon: <Users size={20} />,           label: "Usuarios",      to: "/admin/usuarios" },
    { icon: <Dumbbell size={20} />,        label: "Deportes",      to: "/admin/deportes" },
    { icon: <DoorOpen size={20} />,        label: "Salas",         to: "/admin/salas" },
    { icon: <Calendar size={20} />,        label: "Horarios",      to: "/admin/horarios" },
    { icon: <BookOpen size={20} />,        label: "Reservas",      to: "/admin/reservas" },
  ],
  coach: [
    { icon: <LayoutDashboard size={20} />, label: "Dashboard",    to: "/coach/dashboard" },
    { icon: <Calendar size={20} />,        label: "Mis Horarios",  to: "/coach/horarios" },
    { icon: <Users size={20} />,           label: "Mis Alumnos",   to: "/coach/alumnos" },
    { icon: <BookOpen size={20} />,        label: "Reservas",      to: "/coach/reservas" },
  ],
  user: [
    { icon: <LayoutDashboard size={20} />, label: "Dashboard",    to: "/user/dashboard" },
    { icon: <Dumbbell size={20} />,        label: "Deportes",      to: "/user/deportes" },
    { icon: <Calendar size={20} />,        label: "Horarios",      to: "/user/horarios" },
    { icon: <BookOpen size={20} />,        label: "Mis Reservas",  to: "/user/reservas" },
  ],
}

const roleLabels = {
  admin: { label: "Administrador", badge: "ADMIN" },
  coach: { label: "Entrenador",    badge: "COACH" },
  user:  { label: "Socio",         badge: "USER" },
}

const themeClass = {
  admin: "theme-admin",
  coach: "theme-coach",
  user:  "theme-user",
}

/**
 * Sidebar de Dashboard — fijo, con menú por rol
 */
function Sidebar({ currentPath }) {
  const { user, logout, getRole } = useAuth()
  const navigate = useNavigate()
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const role  = getRole()
  const menu  = menuByRole[role] || []
  const info  = roleLabels[role] || { label: "Usuario", badge: "?" }
  const theme = themeClass[role] || "theme-user"

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  // Inicial del nombre del usuario para el avatar
  const initials = user?.name
    ? user.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)
    : "SC"

  return (
    <div className={theme}>
      {/* ── HEADER SUPERIOR ── */}
      <header className="db-header">
        <Link to="/" className="db-logo">
          <img
            src="/logo_empresa_letra_v1.png"
            alt="SportClub"
            className="db-logo-img"
            onError={(e) => { e.target.style.display = "none" }}
          />
        </Link>

        <div className="db-user-actions">
          <div className="profile-dropdown-wrapper">
            <button
              className="btn-profile-trigger"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              <User size={16} />
              {user?.name || "Usuario"}
              <ChevronDown size={14} />
            </button>

            <div className={`profile-dropdown-menu ${dropdownOpen ? "active" : ""}`}>
              <div className="dropdown-header">
                <div className="dropdown-name">{user?.name || "Usuario"}</div>
                <div className="dropdown-email">{user?.email || ""}</div>
              </div>
              <button className="dropdown-item logout" onClick={handleLogout}>
                <LogOut size={16} />
                Cerrar Sesión
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── SIDEBAR ── */}
      <aside className="db-sidebar">
        <ul className="sidebar-menu">
          {menu.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className={`sidebar-link ${currentPath === item.to ? "active" : ""}`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Badge de rol */}
        <div className="sidebar-role-badge">
          <h5>{info.badge}</h5>
          <p>{info.label}</p>
        </div>
      </aside>
    </div>
  )
}

export default Sidebar
