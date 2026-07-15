import { useEffect, useState, useCallback } from "react"
import { useAuth } from "../../context/AuthContext"
import {
  Users, BookOpen, Calendar, Shield, UserCheck, Dumbbell, DoorOpen
} from "lucide-react"
import { getUsers } from "../../services/userService"
import { getReservations } from "../../services/reservationsService"
import { getSports } from "../../services/sportsService"
import { getRooms } from "../../services/roomsService"
import { showError, extractErrorMessage } from "../../utils/alerts"

function AdminDashboard() {
  const { user } = useAuth()
  const nombre = user?.full_name || user?.name || "Administrador"

  const [users, setUsers] = useState([])
  const [reservations, setReservations] = useState([])
  const [sports, setSports] = useState([])
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(true)

  const loadData = useCallback(async () => {
    setLoading(true)
    try {
      const normalize = (raw, key) => (Array.isArray(raw) ? raw : raw?.[key] || raw?.data || [])
      const [usersData, reservationsData, sportsData, roomsData] = await Promise.all([
        getUsers(),
        getReservations().catch(() => []),
        getSports().catch(() => []),
        getRooms().catch(() => []),
      ])
      setUsers(normalize(usersData, "users"))
      setReservations(normalize(reservationsData, "reservations"))
      setSports(normalize(sportsData, "sports"))
      setRooms(normalize(roomsData, "rooms"))
    } catch (err) {
      showError("No se pudieron cargar los datos del panel", extractErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  const coachesCount = users.filter((u) => u.role === "coach").length
  const recentUsers = [...users]
    .sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0))
    .slice(0, 5)

  const roleLabel = { admin: "Admin", coach: "Coach", user: "Usuario" }

  const overview = [
    { label: "Usuarios", value: users.length, icon: <Users size={20} /> },
    { label: "Deportes", value: sports.length, icon: <Dumbbell size={20} /> },
    { label: "Salas", value: rooms.length, icon: <DoorOpen size={20} /> },
    { label: "Reservas", value: reservations.length, icon: <BookOpen size={20} /> },
  ]
  const maxOverview = Math.max(1, ...overview.map((o) => o.value))

  return (
    <>
      {/* ── BIENVENIDA ── */}
      <div className="welcome-banner">
        <div className="welcome-text">
          <h2>¡Hola, {nombre}! 👋</h2>
          <p>Panel de control del sistema SportClub</p>
        </div>
        <div className="welcome-stats-pill">
          <Shield size={16} />
          Modo Administrador
        </div>
      </div>

      {/* ── MÉTRICAS (datos reales de la API) ── */}
      <div className="db-grid-3">
        <div className="metric-card">
          <div className="metric-info">
            <h4>Total Usuarios</h4>
            <div className="metric-value">{loading ? "…" : users.length}</div>
          </div>
          <div className="metric-icon"><Users size={26} /></div>
        </div>
        <div className="metric-card">
          <div className="metric-info">
            <h4>Reservas Totales</h4>
            <div className="metric-value">{loading ? "…" : reservations.length}</div>
          </div>
          <div className="metric-icon"><BookOpen size={26} /></div>
        </div>
        <div className="metric-card">
          <div className="metric-info">
            <h4>Coaches Activos</h4>
            <div className="metric-value">{loading ? "…" : coachesCount}</div>
          </div>
          <div className="metric-icon"><UserCheck size={26} /></div>
        </div>
      </div>

      {/* ── TABLA DE USUARIOS + ACCIONES ── */}
      <div className="db-grid-2-1">
        <div className="db-card">
          <h3 className="db-card-title">
            <Users size={20} /> Últimos Usuarios Registrados
          </h3>
          <div className="table-responsive">
            <table className="db-table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Email</th>
                  <th>Rol</th>
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr><td colSpan={3} style={{ color: "var(--text-muted)" }}>Cargando...</td></tr>
                )}
                {!loading && recentUsers.length === 0 && (
                  <tr><td colSpan={3} style={{ color: "var(--text-muted)" }}>Sin usuarios registrados.</td></tr>
                )}
                {!loading && recentUsers.map((u) => (
                  <tr key={u.id}>
                    <td>{u.full_name}</td>
                    <td>{u.email}</td>
                    <td><span className={`badge role-${u.role}`}>{roleLabel[u.role] || u.role}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="db-card">
          <h3 className="db-card-title">
            <Shield size={20} /> Acciones Rápidas
          </h3>
          <div className="action-buttons-stack">
            <a href="/admin/usuarios" className="btn-admin-action">
              <Users size={18} /> Gestionar Usuarios
            </a>
            <a href="/admin/deportes" className="btn-admin-action">
              <Dumbbell size={18} /> Gestionar Deportes
            </a>
            <a href="/admin/horarios" className="btn-admin-action">
              <Calendar size={18} /> Ver Horarios
            </a>
            <a href="/admin/reservas" className="btn-admin-action">
              <BookOpen size={18} /> Ver Reservas
            </a>
          </div>
        </div>
      </div>

      {/* ── RESUMEN GENERAL (datos reales) ── */}
      <div className="db-card">
        <h3 className="db-card-title">
          <Dumbbell size={20} /> Resumen General del Sistema
        </h3>
        <div className="mock-chart-wrapper">
          {overview.map((col) => (
            <div className="mock-chart-column-wrapper" key={col.label}>
              <div className="mock-chart-value">{loading ? "…" : col.value}</div>
              <div
                className="mock-chart-bar"
                style={{ height: `${Math.max(6, (col.value / maxOverview) * 100)}%` }}
              ></div>
              <div className="mock-chart-label">{col.label}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default AdminDashboard
