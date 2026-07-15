import { useEffect, useState, useCallback } from "react"
import { useAuth } from "../../context/AuthContext"
import { Award, Calendar, Clock, Dumbbell, CheckCircle2 } from "lucide-react"
import { getMyClasses, getMySchedules } from "../../services/coachService"
import { showError, extractErrorMessage } from "../../utils/alerts"

const dayLabels = {
  1: "Lunes", 2: "Martes", 3: "Miércoles", 4: "Jueves", 5: "Viernes", 6: "Sábado", 7: "Domingo",
}

function CoachDashboard() {
  const { user } = useAuth()
  const nombre = user?.full_name || user?.name || "Entrenador"

  const [classes, setClasses] = useState([])
  const [schedules, setSchedules] = useState([])
  const [loading, setLoading] = useState(true)

  const loadData = useCallback(async () => {
    setLoading(true)
    try {
      const normalize = (raw, key) => (Array.isArray(raw) ? raw : raw?.[key] || raw?.data || [])
      const [classesData, schedulesData] = await Promise.all([
        getMyClasses().catch(() => []),
        getMySchedules().catch(() => []),
      ])
      setClasses(normalize(classesData, "classes"))
      setSchedules(normalize(schedulesData, "schedules"))
    } catch (err) {
      showError("No se pudo cargar tu panel", extractErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  const getSportName = (s) => s.sportRoom?.sport?.name || s.sport?.name || s.sport_name || "Clase"
  const getRoomName = (s) => s.sportRoom?.room?.name || s.room?.name || s.room_name || "—"

  return (
    <>
      {/* ── BIENVENIDA ── */}
      <div className="welcome-banner">
        <div className="welcome-text">
          <h2>¡Bienvenido, {nombre}! 🏋️</h2>
          <p>Gestiona tus horarios y clases desde aquí</p>
        </div>
        <div className="welcome-stats-pill">
          <Award size={16} />
          Panel de Coach
        </div>
      </div>

      {/* ── MÉTRICAS (datos reales) ── */}
      <div className="db-grid-3">
        <div className="metric-card">
          <div className="metric-info">
            <h4>Mis Clases Asignadas</h4>
            <div className="metric-value">{loading ? "…" : classes.length}</div>
          </div>
          <div className="metric-icon"><Dumbbell size={26} /></div>
        </div>
        <div className="metric-card">
          <div className="metric-info">
            <h4>Bloques Horarios</h4>
            <div className="metric-value">{loading ? "…" : schedules.length}</div>
          </div>
          <div className="metric-icon"><Calendar size={26} /></div>
        </div>
        <div className="metric-card">
          <div className="metric-info">
            <h4>Estado</h4>
            <div className="metric-value" style={{ fontSize: "1.5rem", color: "#2eef67" }}>Activo</div>
          </div>
          <div className="metric-icon"><Clock size={26} /></div>
        </div>
      </div>

      {/* ── HORARIOS + PERFIL ── */}
      <div className="db-grid-2-1">
        <div className="db-card">
          <h3 className="db-card-title">
            <Calendar size={20} /> Mi Horario de la Semana
          </h3>
          <div className="table-responsive">
            <table className="db-table">
              <thead>
                <tr>
                  <th>Día</th>
                  <th>Hora</th>
                  <th>Clase</th>
                  <th>Sala</th>
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr><td colSpan={4} style={{ color: "var(--text-muted)" }}>Cargando...</td></tr>
                )}
                {!loading && schedules.length === 0 && (
                  <tr><td colSpan={4} style={{ color: "var(--text-muted)" }}>Aún no tienes horarios asignados.</td></tr>
                )}
                {!loading && schedules.slice(0, 6).map((s) => (
                  <tr key={s.id}>
                    <td>{dayLabels[s.day_of_week] || s.day_of_week}</td>
                    <td>{s.start_time}</td>
                    <td>{getSportName(s)}</td>
                    <td>{getRoomName(s)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="db-card">
          <h3 className="db-card-title">
            <Award size={20} /> Mi Perfil
          </h3>
          <div className="profile-quick-panel">
            <div className="profile-avatar-wrapper">
              <div className="profile-avatar">
                {nombre.charAt(0).toUpperCase()}
              </div>
              <div className="profile-avatar-active"></div>
            </div>
            <h3>{nombre}</h3>
            <p className="profile-role">Coach</p>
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
      </div>

      {/* ── CLASES ASIGNADAS ── */}
      <div className="db-card">
        <h3 className="db-card-title">
          <Dumbbell size={20} /> Mis Clases Asignadas
        </h3>
        {loading ? (
          <p style={{ color: "var(--text-muted)" }}>Cargando...</p>
        ) : classes.length === 0 ? (
          <p style={{ color: "var(--text-muted)" }}>Aún no tienes clases asignadas.</p>
        ) : (
          <div className="classes-deck">
            {classes.map((c) => (
              <div className="class-mini-card" key={c.id}>
                <div className="class-mini-header">
                  <div className="class-mini-icon"><Dumbbell size={18} /></div>
                  <span className="badge success"><CheckCircle2 size={12} /> Activa</span>
                </div>
                <h4>{getSportName(c)}</h4>
                <p>Sala: {getRoomName(c)}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

export default CoachDashboard
