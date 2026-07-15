import { useEffect, useState, useCallback } from "react"
import { Link2 } from "lucide-react"
import CrudManager from "../../components/CrudManager"
import {
  getSportRooms,
  createSportRoom,
  updateSportRoom,
  deleteSportRoom,
} from "../../services/sportRoomsService"
import { getSports } from "../../services/sportsService"
import { getRooms } from "../../services/roomsService"
import { getUsers } from "../../services/userService"
import { showError, extractErrorMessage } from "../../utils/alerts"

/**
 * Flujo 2 — Gestión de Asignaciones (Deporte + Sala + Coach) — rol Administrador
 */
function Asignaciones() {
  const [assignments, setAssignments] = useState([])
  const [sports, setSports] = useState([])
  const [rooms, setRooms] = useState([])
  const [coaches, setCoaches] = useState([])
  const [loading, setLoading] = useState(true)

  const loadAll = useCallback(async () => {
    setLoading(true)
    try {
      const [assignmentsData, sportsData, roomsData, usersData] = await Promise.all([
        getSportRooms(),
        getSports(),
        getRooms(),
        getUsers(),
      ])

      const normalize = (raw, key) => (Array.isArray(raw) ? raw : raw?.[key] || raw?.data || [])

      setAssignments(normalize(assignmentsData, "sportRooms"))
      setSports(normalize(sportsData, "sports"))
      setRooms(normalize(roomsData, "rooms"))
      const users = normalize(usersData, "users")
      setCoaches(users.filter((u) => u.role === "coach"))
    } catch (err) {
      showError("No se pudieron cargar las asignaciones", extractErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadAll()
  }, [loadAll])

  const sportName = (id) => sports.find((s) => s.id === id)?.name || `#${id}`
  const roomName = (id) => rooms.find((r) => r.id === id)?.name || `#${id}`
  const coachName = (id) => coaches.find((c) => c.id === id)?.full_name || `#${id}`

  const columns = [
    { key: "sport_id", label: "Deporte", render: (row) => sportName(row.sport_id) },
    { key: "room_id", label: "Sala", render: (row) => roomName(row.room_id) },
    { key: "coach_id", label: "Coach", render: (row) => coachName(row.coach_id) },
    {
      key: "status",
      label: "Estado",
      render: (row) => (
        <span className={`badge ${row.status ? "success" : "danger"}`}>
          {row.status ? "Activa" : "Inactiva"}
        </span>
      ),
    },
  ]

  const fields = [
    {
      name: "sport_id",
      label: "Deporte",
      type: "select",
      required: true,
      colSize: 12,
      options: sports.map((s) => ({ value: s.id, label: s.name })),
      numeric: true,
    },
    {
      name: "room_id",
      label: "Sala",
      type: "select",
      required: true,
      colSize: 12,
      options: rooms.map((r) => ({ value: r.id, label: r.name })),
      numeric: true,
    },
    {
      name: "coach_id",
      label: "Coach",
      type: "select",
      required: true,
      colSize: 12,
      options: coaches.map((c) => ({ value: c.id, label: c.full_name })),
      numeric: true,
    },
    { name: "observation", label: "Observación", type: "textarea", colSize: 12 },
    { name: "status", label: "Estado", type: "checkbox", checkboxLabel: "Activa", colSize: 6 },
  ]

  return (
    <>
      <div className="welcome-banner">
        <div className="welcome-text">
          <h2>Gestión de Asignaciones</h2>
          <p>Vincula Deporte + Sala + Coach para habilitar clases</p>
        </div>
        <div className="welcome-stats-pill">
          <Link2 size={16} />
          {assignments.length} asignaciones
        </div>
      </div>

      <CrudManager
        title="Asignación"
        icon={<Link2 size={20} />}
        columns={columns}
        items={assignments}
        loading={loading}
        fields={fields}
        onCreate={createSportRoom}
        onUpdate={updateSportRoom}
        onDelete={deleteSportRoom}
        onReload={loadAll}
        emptyMessage="Aún no hay asignaciones registradas."
        addLabel="Nueva Asignación"
      />
    </>
  )
}

export default Asignaciones
