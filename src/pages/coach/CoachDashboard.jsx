import { useAuth } from "../../context/AuthContext"
import {
  Award, Users, Calendar, Clock,
  Dumbbell, CheckCircle2
} from "lucide-react"

function CoachDashboard() {
  const { user } = useAuth()
  const nombre = user?.name || "Entrenador"

  return (
    <>
      {/* ── BIENVENIDA ── */}
      <div className="welcome-banner">
        <div className="welcome-text">
          <h2>¡Bienvenido, {nombre}! 🏋️</h2>
          <p>Gestiona tus horarios, alumnos y clases desde aquí</p>
        </div>
        <div className="welcome-stats-pill">
          <Award size={16} />
          Panel de Coach
        </div>
      </div>

      {/* ── MÉTRICAS ── */}
      <div className="db-grid-3">
        <div className="metric-card">
          <div className="metric-info">
            <h4>Mis Alumnos</h4>
            <div className="metric-value">24</div>
          </div>
          <div className="metric-icon"><Users size={26} /></div>
        </div>
        <div className="metric-card">
          <div className="metric-info">
            <h4>Clases Esta Semana</h4>
            <div className="metric-value">12</div>
          </div>
          <div className="metric-icon"><Calendar size={26} /></div>
        </div>
        <div className="metric-card">
          <div className="metric-info">
            <h4>Horas Impartidas</h4>
            <div className="metric-value">36</div>
          </div>
          <div className="metric-icon"><Clock size={26} /></div>
        </div>
      </div>

      {/* ── HORARIOS + PERFIL ── */}
      <div className="db-grid-2-1">
        <div className="db-card">
          <h3 className="db-card-title">
            <Calendar size={20} /> Horarios de Esta Semana
          </h3>
          <div className="table-responsive">
            <table className="db-table">
              <thead>
                <tr>
                  <th>Día</th>
                  <th>Hora</th>
                  <th>Clase</th>
                  <th>Sala</th>
                  <th>Cupos</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Lunes</td>
                  <td>08:00</td>
                  <td>CrossFit Matutino</td>
                  <td>Sala A</td>
                  <td><span className="badge success">12/15</span></td>
                </tr>
                <tr>
                  <td>Martes</td>
                  <td>10:00</td>
                  <td>Yoga & Flexibilidad</td>
                  <td>Sala B</td>
                  <td><span className="badge success">8/20</span></td>
                </tr>
                <tr>
                  <td>Miércoles</td>
                  <td>17:00</td>
                  <td>Funcional Avanzado</td>
                  <td>Sala A</td>
                  <td><span className="badge danger">15/15</span></td>
                </tr>
                <tr>
                  <td>Viernes</td>
                  <td>09:00</td>
                  <td>HIIT Intensivo</td>
                  <td>Sala C</td>
                  <td><span className="badge success">6/12</span></td>
                </tr>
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
            <p className="profile-role">Coach Certificado</p>
            <div className="profile-meta-list">
              <div className="profile-meta-item">
                <span className="meta-label">Email</span>
                <span className="meta-value">{user?.email || "coach1@demo.cl"}</span>
              </div>
              <div className="profile-meta-item">
                <span className="meta-label">Especialidad</span>
                <span className="meta-value">CrossFit & Funcional</span>
              </div>
              <div className="profile-meta-item">
                <span className="meta-label">Estado</span>
                <span className="meta-value" style={{ color: "#2eef67" }}>Activo ✓</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── CLASES DISPONIBLES ── */}
      <div className="db-card">
        <h3 className="db-card-title">
          <Dumbbell size={20} /> Clases Disponibles para Asignar
        </h3>
        <div className="classes-deck">
          {["CrossFit", "Yoga", "Funcional", "HIIT", "Spinning", "Pilates"].map((clase) => (
            <div className="class-mini-card" key={clase}>
              <div className="class-mini-header">
                <div className="class-mini-icon"><Dumbbell size={18} /></div>
                <span className="badge success"><CheckCircle2 size={12} /> Activa</span>
              </div>
              <h4>{clase}</h4>
              <p>Clase grupal disponible para programar en tus horarios de la semana.</p>
              <button className="btn-class-action">Asignar Clase</button>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default CoachDashboard