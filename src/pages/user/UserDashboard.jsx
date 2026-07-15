import { useEffect, useState, useCallback } from "react"
import { useAuth } from "../../context/AuthContext"
import { User, BookOpen, Calendar, Dumbbell, CheckCircle2, Star } from "lucide-react"
import { getAvailableClasses } from "../../services/memberService"
import { getMyReservations } from "../../services/reservationsService"
import { showError, extractErrorMessage } from "../../utils/alerts"

function UserDashboard() {
  const { user } = useAuth()
  const nombre = user?.full_name || user?.name || "Socio"

  const [classes, setClasses] = useState([])
  const [reservations, setReservations] = useState([])
  const [loading, setLoading] = useState(true)

  const loadData = useCallback(async () => {
    setLoading(true)
    try {
      const normalize = (raw, key) => (Array.isArray(raw) ? raw : raw?.[key] || raw?.data || [])
      const [classesData, reservationsData] = await Promise.all([
        getAvailableClasses().catch(() => []),
        getMyReservations().catch(() => []),
      ])
      setClasses(normalize(classesData, "classes"))
      setReservations(normalize(reservationsData, "reservations"))
    } catch (err) {
      showError("No se pudo cargar tu panel", extractErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  const activeReservations = reservations.filter(
    (r) => !["cancelled", "cancelada", "cancelado"].includes((r.status || "").toLowerCase())
  )

  const getSportName = (c) => c.sport?.name || c.sport_name || "Clase"

  return (
    <>
      {/* ── BIENVENIDA ── */}
      <div className="welcome-banner">
        <div className="welcome-text">
          <h2>¡Hola, {nombre}! 💪</h2>
          <p>Revisa tus reservas y clases disponibles</p>
        </div>
        <div className="welcome-stats-pill">
          <Star size={16} />
          Socio SportClub
        </div>
      </div>

      {/* ── MÉTRICAS (datos reales) ── */}
      <div className="db-grid-3">
        <div className="metric-card">
          <div className="metric-info">
            <h4>Mis Reservas Activas</h4>
            <div className="metric-value">{loading ? "…" : activeReservations.length}</div>
          </div>
          <div className="metric-icon"><BookOpen size={26} /></div>
        </div>
        <div className="metric-card">
          <div className="metric-info">
            <h4>Clases Disponibles</h4>
            <div className="metric-value">{loading ? "…" : classes.length}</div>
          </div>
          <div className="metric-icon"><Calendar size={26} /></div>
        </div>
        <div className="metric-card">
          <div className="metric-info">
            <h4>Reservas Totales</h4>
            <div className="metric-value">{loading ? "…" : reservations.length}</div>
          </div>
          <div className="metric-icon"><Dumbbell size={26} /></div>
        </div>
      </div>

      {/* ── RESERVAS ACTIVAS + PERFIL ── */}
      <div className="db-grid-1-2">
        <div className="db-card">
          <h3 className="db-card-title">
            <User size={20} /> Mi Perfil
          </h3>
          <div className="profile-quick-panel">
            <div className="profile-avatar-wrapper">
              <div className="profile-avatar">
                {nombre.charAt(0).toUpperCase()}
              </div>
              <div className="profile-avatar-active"></div>
            </div>
            <h3>{nombre}</h3>
            <p className="profile-role">Socio</p>
            <div className="profile-meta-list">
              <div className="profile-meta-item">
                <span className="meta-label">Email</span>
                <span className="meta-value">{user?.email}</span>
              </div>
              <div className="profile-meta-item">
                <span className="meta-label">Estado</span>
                <span className="meta-value" style={{ color: "#2eef67" }}>Activo ✓</span>
              </div>
            </div>
          </div>
        </div>

        <div className="db-card">
          <h3 className="db-card-title">
            <BookOpen size={20} /> Mis Reservas Activas
          </h3>
          <div className="table-responsive">
            <table className="db-table">
              <thead>
                <tr>
                  <th>Clase</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr><td colSpan={2} style={{ color: "var(--text-muted)" }}>Cargando...</td></tr>
                )}
                {!loading && activeReservations.length === 0 && (
                  <tr><td colSpan={2} style={{ color: "var(--text-muted)" }}>Aún no tienes reservas activas.</td></tr>
                )}
                {!loading && activeReservations.slice(0, 6).map((r) => (
                  <tr key={r.id}>
                    <td>{r.classSchedule?.sportRoom?.sport?.name || `Reserva #${r.id}`}</td>
                    <td><span className="badge success">{r.status || "activa"}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ── CLASES DISPONIBLES ── */}
      <div className="db-card">
        <h3 className="db-card-title">
          <Dumbbell size={20} /> Clases Disponibles
        </h3>
        {loading ? (
          <p style={{ color: "var(--text-muted)" }}>Cargando...</p>
        ) : classes.length === 0 ? (
          <p style={{ color: "var(--text-muted)" }}>No hay clases disponibles por el momento.</p>
        ) : (
          <div className="classes-deck">
            {classes.slice(0, 6).map((c) => (
              <div className="class-mini-card" key={c.id}>
                <div className="class-mini-header">
                  <div className="class-mini-icon"><Dumbbell size={18} /></div>
                  <span className="badge success"><CheckCircle2 size={12} /> Disponible</span>
                </div>
                <h4>{getSportName(c)}</h4>
                <p>Revisa el detalle y reserva en "Clases Disponibles".</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

export default UserDashboard
