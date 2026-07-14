import { useAuth } from "../../context/AuthContext"
import {
  Users, BookOpen, Calendar, TrendingUp,
  Shield, UserCheck, Dumbbell, Clock
} from "lucide-react"

function AdminDashboard() {
  const { user } = useAuth()
  const nombre = user?.name || "Administrador"

  const chartData = [
    { label: "Lun", value: 65, height: 65 },
    { label: "Mar", value: 80, height: 80 },
    { label: "Mié", value: 55, height: 55 },
    { label: "Jue", value: 90, height: 90 },
    { label: "Vie", value: 75, height: 75 },
    { label: "Sáb", value: 100, height: 100 },
  ]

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

      {/* ── MÉTRICAS ── */}
      <div className="db-grid-3">
        <div className="metric-card">
          <div className="metric-info">
            <h4>Total Usuarios</h4>
            <div className="metric-value">128</div>
          </div>
          <div className="metric-icon"><Users size={26} /></div>
        </div>
        <div className="metric-card">
          <div className="metric-info">
            <h4>Reservas Hoy</h4>
            <div className="metric-value">34</div>
          </div>
          <div className="metric-icon"><BookOpen size={26} /></div>
        </div>
        <div className="metric-card">
          <div className="metric-info">
            <h4>Coaches Activos</h4>
            <div className="metric-value">8</div>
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
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Juan Pérez</td>
                  <td>juan@demo.cl</td>
                  <td><span className="badge role-user">Usuario</span></td>
                  <td><span className="badge success">Activo</span></td>
                </tr>
                <tr>
                  <td>María González</td>
                  <td>maria@demo.cl</td>
                  <td><span className="badge role-coach">Coach</span></td>
                  <td><span className="badge success">Activo</span></td>
                </tr>
                <tr>
                  <td>Carlos Ruiz</td>
                  <td>carlos@demo.cl</td>
                  <td><span className="badge role-user">Usuario</span></td>
                  <td><span className="badge danger">Inactivo</span></td>
                </tr>
                <tr>
                  <td>Admin Demo</td>
                  <td>admin1@demo.cl</td>
                  <td><span className="badge role-admin">Admin</span></td>
                  <td><span className="badge success">Activo</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="db-card">
          <h3 className="db-card-title">
            <Shield size={20} /> Acciones Rápidas
          </h3>
          <div className="action-buttons-stack">
            <a href="#" className="btn-admin-action">
              <Users size={18} /> Gestionar Usuarios
            </a>
            <a href="#" className="btn-admin-action">
              <Dumbbell size={18} /> Gestionar Deportes
            </a>
            <a href="#" className="btn-admin-action">
              <Calendar size={18} /> Ver Horarios
            </a>
            <a href="#" className="btn-admin-action">
              <BookOpen size={18} /> Ver Reservas
            </a>
          </div>
        </div>
      </div>

      {/* ── GRÁFICO DE ACTIVIDAD ── */}
      <div className="db-card">
        <h3 className="db-card-title">
          <TrendingUp size={20} /> Actividad Semanal — Reservas
        </h3>
        <div className="mock-chart-wrapper">
          {chartData.map((col) => (
            <div className="mock-chart-column-wrapper" key={col.label}>
              <div className="mock-chart-value">{col.value}</div>
              <div
                className="mock-chart-bar"
                style={{ height: `${col.height}%` }}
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