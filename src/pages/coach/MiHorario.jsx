import { useEffect, useState, useCallback } from "react"
import { Calendar } from "lucide-react"
import { getMySchedules } from "../../services/coachService"
import { showError, extractErrorMessage } from "../../utils/alerts"

const dayLabels = {
  1: "Lunes", 2: "Martes", 3: "Miércoles", 4: "Jueves", 5: "Viernes", 6: "Sábado", 7: "Domingo",
}

/**
 * Flujo 6 — Mi Horario — rol Coach
 * Consume GET /api/coach/my-schedules
 */
function MiHorario() {
  const [schedules, setSchedules] = useState([])
  const [loading, setLoading] = useState(true)

  const loadSchedules = useCallback(async () => {
    setLoading(true)
    try {
      const data = await getMySchedules()
      setSchedules(Array.isArray(data) ? data : data?.schedules || data?.data || [])
    } catch (err) {
      showError("No se pudo cargar tu horario", extractErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadSchedules()
  }, [loadSchedules])

  const getSportName = (s) => s.sportRoom?.sport?.name || s.sport?.name || s.sport_name || "Clase"
  const getRoomName = (s) => s.sportRoom?.room?.name || s.room?.name || s.room_name || "—"

  return (
    <>
      <div className="welcome-banner">
        <div className="welcome-text">
          <h2>Mi Horario</h2>
          <p>Bloques horarios de tus clases durante la semana</p>
        </div>
        <div className="welcome-stats-pill">
          <Calendar size={16} />
          {schedules.length} bloques
        </div>
      </div>

      <div className="db-card">
        <div className="table-responsive">
          <table className="db-table">
            <thead>
              <tr>
                <th>Día</th>
                <th>Inicio</th>
                <th>Término</th>
                <th>Clase</th>
                <th>Sala</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr><td colSpan={5} style={{ color: "var(--text-muted)" }}>Cargando...</td></tr>
              )}
              {!loading && schedules.length === 0 && (
                <tr><td colSpan={5} style={{ color: "var(--text-muted)" }}>Aún no tienes horarios asignados.</td></tr>
              )}
              {!loading && schedules.map((s) => (
                <tr key={s.id}>
                  <td>{dayLabels[s.day_of_week] || s.day_of_week}</td>
                  <td>{s.start_time}</td>
                  <td>{s.end_time}</td>
                  <td>{getSportName(s)}</td>
                  <td>{getRoomName(s)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

export default MiHorario
