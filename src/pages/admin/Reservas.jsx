import { useEffect, useState, useCallback } from "react"
import { ClipboardList } from "lucide-react"
import { getReservations } from "../../services/reservationsService"
import { showError, extractErrorMessage } from "../../utils/alerts"

/**
 * Vista de apoyo para el Administrador — Listado general de Reservas (solo lectura).
 * Consume GET /api/reservations.
 *
 * Nota: el backend solo permite cancelar una reserva a su propio dueño
 * (PATCH /api/reservations/:id/cancel valida reservation.user_id === usuario autenticado),
 * por lo que esta vista no incluye acción de cancelar para reservas de otros socios.
 */
function Reservas() {
  const [reservations, setReservations] = useState([])
  const [loading, setLoading] = useState(true)

  const loadReservations = useCallback(async () => {
    setLoading(true)
    try {
      const data = await getReservations()
      setReservations(Array.isArray(data) ? data : data?.reservations || data?.data || [])
    } catch (err) {
      showError("No se pudieron cargar las reservas", extractErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadReservations()
  }, [loadReservations])

  const getSportName = (r) => r.classSchedule?.sportRoom?.sport?.name || `Horario #${r.class_schedule_id}`
  const getRoomName = (r) => r.classSchedule?.sportRoom?.room?.name || "—"
  const getUserLabel = (r) => r.user?.email || `Usuario #${r.user_id}`

  return (
    <>
      <div className="welcome-banner">
        <div className="welcome-text">
          <h2>Reservas del Sistema</h2>
          <p>Visualiza todas las reservas realizadas por los socios</p>
        </div>
        <div className="welcome-stats-pill">
          <ClipboardList size={16} />
          {reservations.length} reservas
        </div>
      </div>

      <div className="db-card">
        <div className="table-responsive">
          <table className="db-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Usuario</th>
                <th>Deporte</th>
                <th>Sala</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr><td colSpan={5} style={{ color: "var(--text-muted)" }}>Cargando...</td></tr>
              )}
              {!loading && reservations.length === 0 && (
                <tr><td colSpan={5} style={{ color: "var(--text-muted)" }}>No hay reservas registradas.</td></tr>
              )}
              {!loading && reservations.map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td>{getUserLabel(r)}</td>
                  <td>{getSportName(r)}</td>
                  <td>{getRoomName(r)}</td>
                  <td>
                    <span className={`badge ${r.status === "cancelled" ? "danger" : "success"}`}>
                      {r.status || "active"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

export default Reservas
