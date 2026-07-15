import { useEffect, useState, useCallback } from "react"
import { BookOpen, Dumbbell } from "lucide-react"
import { getMyClasses } from "../../services/coachService"
import { showError, extractErrorMessage } from "../../utils/alerts"

/**
 * Flujo 5 — Mis Clases — rol Coach
 * Consume GET /api/coach/my-classes
 *
 * Nota: los nombres de campo anidados (sport, room, etc.) se leen de forma
 * defensiva porque dependen de cómo el backend puebla las relaciones. Ajustar
 * los accesos según la respuesta real observada en el navegador (Network tab).
 */
function MisClases() {
  const [classes, setClasses] = useState([])
  const [loading, setLoading] = useState(true)

  const loadClasses = useCallback(async () => {
    setLoading(true)
    try {
      const data = await getMyClasses()
      setClasses(Array.isArray(data) ? data : data?.classes || data?.data || [])
    } catch (err) {
      showError("No se pudieron cargar tus clases", extractErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadClasses()
  }, [loadClasses])

  const getSportName = (c) => c.sport?.name || c.sport_name || "Deporte"
  const getRoomName = (c) => c.room?.name || c.room_name || "Sala"
  const getCapacity = (c) => c.room?.capacity ?? c.capacity ?? "—"

  return (
    <>
      <div className="welcome-banner">
        <div className="welcome-text">
          <h2>Mis Clases</h2>
          <p>Clases que tienes asignadas actualmente</p>
        </div>
        <div className="welcome-stats-pill">
          <BookOpen size={16} />
          {classes.length} clases
        </div>
      </div>

      <div className="db-card">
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
                  <span className="badge success">Asignada</span>
                </div>
                <h4>{getSportName(c)}</h4>
                <p>
                  Sala: {getRoomName(c)} · Capacidad: {getCapacity(c)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

export default MisClases
