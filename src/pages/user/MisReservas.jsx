import { useEffect, useState, useCallback } from "react"
import { BookOpen, XCircle } from "lucide-react"
import { getMyReservations, cancelReservation } from "../../services/reservationsService"
import { confirmAction, showSuccess, showError, extractErrorMessage } from "../../utils/alerts"

/**
 * Flujo 9 — Mis Reservas / Cancelar Reserva — rol Usuario
 * Consume GET /api/reservations/my-reservations y PATCH /api/reservations/:id/cancel
 */
function MisReservas() {
  const [reservations, setReservations] = useState([])
  const [loading, setLoading] = useState(true)

  const loadReservations = useCallback(async () => {
    setLoading(true)
    try {
      const data = await getMyReservations()
      setReservations(Array.isArray(data) ? data : data?.reservations || data?.data || [])
    } catch (err) {
      showError("No se pudieron cargar tus reservas", extractErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadReservations()
  }, [loadReservations])

  const isCancelled = (r) => ["cancelled", "cancelada", "cancelado"].includes((r.status || "").toLowerCase())

  const getSportName = (r) => r.classSchedule?.sportRoom?.sport?.name || r.sport_name || "Clase"
  const getSchedule = (r) => {
    const cs = r.classSchedule
    if (!cs) return `Horario #${r.class_schedule_id}`
    return `${cs.start_time || ""} - ${cs.end_time || ""}`
  }

  const handleCancel = async (reservation) => {
    const confirmed = await confirmAction({
      title: "¿Cancelar tu reserva?",
      text: "Podrás reservar nuevamente si cambias de opinión.",
      confirmText: "Sí, cancelar",
    })
    if (!confirmed) return
    try {
      await cancelReservation(reservation.id)
      await showSuccess("Reserva cancelada")
      loadReservations()
    } catch (err) {
      showError("No se pudo cancelar", extractErrorMessage(err))
    }
  }

  return (
    <>
      <div className="welcome-banner">
        <div className="welcome-text">
          <h2>Mis Reservas</h2>
          <p>Consulta y administra tus reservas activas</p>
        </div>
        <div className="welcome-stats-pill">
          <BookOpen size={16} />
          {reservations.length} reservas
        </div>
      </div>

      <div className="db-card">
        <div className="table-responsive">
          <table className="db-table">
            <thead>
              <tr>
                <th>Clase</th>
                <th>Horario</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr><td colSpan={4} style={{ color: "var(--text-muted)" }}>Cargando...</td></tr>
              )}
              {!loading && reservations.length === 0 && (
                <tr><td colSpan={4} style={{ color: "var(--text-muted)" }}>Aún no tienes reservas.</td></tr>
              )}
              {!loading && reservations.map((r) => (
                <tr key={r.id}>
                  <td>{getSportName(r)}</td>
                  <td>{getSchedule(r)}</td>
                  <td>
                    <span className={`badge ${isCancelled(r) ? "danger" : "success"}`}>
                      {r.status || "activa"}
                    </span>
                  </td>
                  <td>
                    {!isCancelled(r) && (
                      <button className="btn-action-delete" type="button" onClick={() => handleCancel(r)}>
                        <XCircle size={14} /> Cancelar
                      </button>
                    )}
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

export default MisReservas
