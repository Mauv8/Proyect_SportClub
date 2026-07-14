import { useAuth } from "../../context/AuthContext"
import {
  User, BookOpen, Calendar, Clock,
  Dumbbell, CheckCircle2, Star
} from "lucide-react"

function UserDashboard() {
  const { user } = useAuth()
  const nombre = user?.name || "Socio"

  return (
    <>
      {/* ── BIENVENIDA ── */}
      <div className="welcome-banner">
        <div className="welcome-text">
          <h2>¡Hola, {nombre}! 💪</h2>
          <p>Revisa tus reservas, horarios y clases disponibles</p>
        </div>
        <div className="welcome-stats-pill">
          <Star size={16} />
          Plan Premium Activo
        </div>
      </div>

      {/* ── MÉTRICAS ── */}
      <div className="db-grid-3">
        <div className="metric-card">
          <div className="metric-info">
            <h4>Mis Reservas</h4>
            <div className="metric-value">3</div>
          </div>
          <div className="metric-icon"><BookOpen size={26} /></div>
        </div>
        <div className="metric-card">
          <div className="metric-info">
            <h4>Clases Esta Semana</h4>
            <div className="metric-value">5</div>
          </div>
          <div className="metric-icon"><Calendar size={26} /></div>
        </div>
        <div className="metric-card">
          <div className="metric-info">
            <h4>Horas Entrenadas</h4>
            <div className="metric-value">12</div>
          </div>
          <div className="metric-icon"><Clock size={26} /></div>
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
            <p className="profile-role">Socio Premium</p>
            <div className="profile-meta-list">
              <div className="profile-meta-item">
                <span className="meta-label">Email</span>
                <span className="meta-value">{user?.email || "usuario1@demo.cl"}</span>
              </div>
              <div className="profile-meta-item">
                <span className="meta-label">Plan</span>
                <span className="meta-value">Premium</span>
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
                  <th>Día</th>
                  <th>Hora</th>
                  <th>Coach</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>CrossFit</td>
                  <td>Lunes</td>
                  <td>08:00</td>
                  <td>Coach Demo</td>
                  <td><span className="badge success">Confirmada</span></td>
                </tr>
                <tr>
                  <td>Yoga</td>
                  <td>Martes</td>
                  <td>10:00</td>
                  <td>Coach Demo</td>
                  <td><span className="badge success">Confirmada</span></td>
                </tr>
                <tr>
                  <td>HIIT</td>
                  <td>Viernes</td>
                  <td>09:00</td>
                  <td>Coach Demo</td>
                  <td><span className="badge success">Confirmada</span></td>
                </tr>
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
        <div className="classes-deck">
          {[
            { name: "CrossFit", desc: "Entrenamiento de alta intensidad para todos los niveles." },
            { name: "Yoga",     desc: "Flexibilidad y equilibrio mental para tu bienestar." },
            { name: "Funcional", desc: "Movimientos naturales que mejoran tu calidad de vida." },
            { name: "HIIT",     desc: "Intervalos de alta intensidad, máximos resultados." },
          ].map((clase) => (
            <div className="class-mini-card" key={clase.name}>
              <div className="class-mini-header">
                <div className="class-mini-icon"><Dumbbell size={18} /></div>
                <span className="badge success"><CheckCircle2 size={12} /> Disponible</span>
              </div>
              <h4>{clase.name}</h4>
              <p>{clase.desc}</p>
              <button className="btn-class-action">Reservar</button>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default UserDashboard