import { useEffect, useState, useCallback } from "react"
import { Calendar } from "lucide-react"
import CrudManager from "../../components/CrudManager"
import {
  getClassSchedules,
  createClassSchedule,
  updateClassSchedule,
  deleteClassSchedule,
} from "../../services/classSchedulesService"
import { getSportRooms } from "../../services/sportRoomsService"
import { getSports } from "../../services/sportsService"
import { getRooms } from "../../services/roomsService"
import { showError, extractErrorMessage } from "../../utils/alerts"

// Nota: el valor numérico de day_of_week debe coincidir con la convención
// usada por el backend. Se asume 1=Lunes ... 7=Domingo; ajustar si al probar
// contra la API real la numeración es distinta (por ejemplo 0=Domingo).
const dayOptions = [
  { value: 1, label: "Lunes" },
  { value: 2, label: "Martes" },
  { value: 3, label: "Miércoles" },
  { value: 4, label: "Jueves" },
  { value: 5, label: "Viernes" },
  { value: 6, label: "Sábado" },
  { value: 7, label: "Domingo" },
]

/**
 * Flujo 3 — Gestión de Horarios — rol Administrador
 */
function Horarios() {
  const [schedules, setSchedules] = useState([])
  const [sportRooms, setSportRooms] = useState([])
  const [sports, setSports] = useState([])
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(true)

  const loadAll = useCallback(async () => {
    setLoading(true)
    try {
      const [schedulesData, sportRoomsData, sportsData, roomsData] = await Promise.all([
        getClassSchedules(),
        getSportRooms(),
        getSports(),
        getRooms(),
      ])
      const normalize = (raw, key) => (Array.isArray(raw) ? raw : raw?.[key] || raw?.data || [])
      setSchedules(normalize(schedulesData, "classSchedules"))
      setSportRooms(normalize(sportRoomsData, "sportRooms"))
      setSports(normalize(sportsData, "sports"))
      setRooms(normalize(roomsData, "rooms"))
    } catch (err) {
      showError("No se pudieron cargar los horarios", extractErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadAll()
  }, [loadAll])

  const sportRoomLabel = (sr) => {
    const sport = sports.find((s) => s.id === sr.sport_id)?.name || `Deporte #${sr.sport_id}`
    const room = rooms.find((r) => r.id === sr.room_id)?.name || `Sala #${sr.room_id}`
    return `${sport} — ${room}`
  }

  const sportRoomOptions = sportRooms.map((sr) => ({ value: sr.id, label: sportRoomLabel(sr) }))

  const resolveSportRoomLabel = (id) => {
    const sr = sportRooms.find((s) => s.id === id)
    return sr ? sportRoomLabel(sr) : `#${id}`
  }

  const dayLabel = (value) => dayOptions.find((d) => d.value === value)?.label || value

  const columns = [
    { key: "sport_room_id", label: "Deporte / Sala", render: (row) => resolveSportRoomLabel(row.sport_room_id) },
    { key: "day_of_week", label: "Día", render: (row) => dayLabel(row.day_of_week) },
    { key: "start_time", label: "Inicio" },
    { key: "end_time", label: "Término" },
    {
      key: "status",
      label: "Estado",
      render: (row) => (
        <span className={`badge ${row.status ? "success" : "danger"}`}>
          {row.status ? "Activo" : "Inactivo"}
        </span>
      ),
    },
  ]

  const fields = [
    {
      name: "sport_room_id",
      label: "Deporte / Sala",
      type: "select",
      required: true,
      colSize: 12,
      numeric: true,
      options: sportRoomOptions,
    },
    {
      name: "day_of_week",
      label: "Día de la Semana",
      type: "select",
      required: true,
      colSize: 6,
      numeric: true,
      options: dayOptions,
    },
    { name: "start_time", label: "Hora de Inicio", type: "time", required: true, colSize: 6 },
    { name: "end_time", label: "Hora de Término", type: "time", required: true, colSize: 6 },
    { name: "status", label: "Estado", type: "checkbox", checkboxLabel: "Activo", colSize: 6 },
  ]

  return (
    <>
      <div className="welcome-banner">
        <div className="welcome-text">
          <h2>Gestión de Horarios</h2>
          <p>Define los bloques horarios de cada clase</p>
        </div>
        <div className="welcome-stats-pill">
          <Calendar size={16} />
          {schedules.length} horarios
        </div>
      </div>

      <CrudManager
        title="Horario"
        icon={<Calendar size={20} />}
        columns={columns}
        items={schedules}
        loading={loading}
        fields={fields}
        onCreate={createClassSchedule}
        onUpdate={updateClassSchedule}
        onDelete={deleteClassSchedule}
        onReload={loadAll}
        emptyMessage="Aún no hay horarios registrados."
        addLabel="Nuevo Horario"
      />
    </>
  )
}

export default Horarios
