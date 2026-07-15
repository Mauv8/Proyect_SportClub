import { useEffect, useState, useCallback } from "react"
import { Dumbbell, Clock } from "lucide-react"
import { getAvailableClasses } from "../../services/memberService"
import { createReservation } from "../../services/reservationsService"
import { confirmAction, showSuccess, showError, extractErrorMessage } from "../../utils/alerts"

const dayLabels = {
  1: "Lunes", 2: "Martes", 3: "Miércoles", 4: "Jueves", 5: "Viernes", 6: "Sábado", 7: "Domingo",
}

/**
 * Flujo 7 — Clases Disponibles — rol Usuario
 * Flujo 8 — Crear Reserva — rol Usuario
 *
 * GET /api/member/classes retorna cada asignación Deporte+Sala+Coach (SportRoom)
 * junto a su arreglo "schedules" (bloques día/hora). La reserva se crea sobre
 * un horario específico: POST /api/reservations { class_schedule_id }.
 */
function ClasesDisponibles() {
  const [classes, setClasses] = useState([])
  const [loading, setLoading] = useState(true)
  const [reservingId, setReservingId] = useState(null)

  const loadClasses = useCallback(async () => {
    setLoading(true)
    try {
      const data = await getAvailableClasses()
      setClasses(Array.isArray(data) ? data : data?.classes || data?.data || [])
    } catch (err) {
      showError("No se pudieron cargar las clases", extractErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadClasses()
  }, [loadClasses])

  const handleReserve = async (classItem, schedule) => {
    const confirmed = await confirmAction({
      title: "¿Confirmar reserva?",
      text: `${classItem.sport?.name || "Clase"} · ${dayLabels[schedule.day_of_week] || ""} ${schedule.start_time}`,
      confirmText: "Sí, reservar",
      icon: "question",
    })
    if (!confirmed) return

    setReservingId(schedule.id)
    try {
      await createReservation({ class_schedule_id: schedule.id })
      await showSuccess("¡Reserva realizada!", "Puedes revisarla en Mis Reservas.")
    } catch (err) {
      showError("No se pudo reservar", extractErrorMessage(err))
    } finally {
      setReservingId(null)
    }
  }

  const totalSchedules = classes.reduce((total, c) => total + (c.schedules?.length || 0), 0)

  return (
    <>
      <div className="welcome-banner">
        <div className="welcome-text">
          <h2>Clases Disponibles</h2>
          <p>Explora y reserva tu próximo horario</p>
        </div>
        <div className="welcome-stats-pill">
          <Dumbbell size={16} />
          {classes.length} clases · {totalSchedules} horarios
        </div>
      </div>

      <div className="db-card">
        {loading ? (
          <p style={{ color: "var(--text-muted)" }}>Cargando...</p>
        ) : classes.length === 0 ? (
          <p style={{ color: "var(--text-muted)" }}>No hay clases disponibles por el momento.</p>
        ) : (
          <div className="classes-deck">
            {classes.map((c) => (
              <div className="class-mini-card" key={c.id}>
                <div className="class-mini-header">
                  <div className="class-mini-icon"><Dumbbell size={18} /></div>
                </div>
                <h4>{c.sport?.name || "Deporte"}</h4>
                <p>
                  Sala: {c.room?.name || "—"}<br />
                  Coach: {c.coach?.email || "Por confirmar"}
                </p>

                {(c.schedules || []).length === 0 ? (
                  <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    Sin horarios publicados todavía.
                  </p>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    {c.schedules.map((s) => (
                      <div
                        key={s.id}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          background: "rgba(255,255,255,0.03)",
                          borderRadius: "8px",
                          padding: "0.5rem 0.75rem",
                        }}
                      >
                        <span style={{ fontSize: "0.8rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                          <Clock size={13} />
                          {dayLabels[s.day_of_week] || s.day_of_week} · {s.start_time?.slice(0, 5)} - {s.end_time?.slice(0, 5)}
                        </span>
                        <button
                          className="btn-class-action"
                          onClick={() => handleReserve(c, s)}
                          disabled={reservingId === s.id}
                        >
                          {reservingId === s.id ? "Reservando..." : "Reservar"}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

export default ClasesDisponibles
