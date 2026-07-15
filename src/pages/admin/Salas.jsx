import { useEffect, useState, useCallback } from "react"
import { DoorOpen } from "lucide-react"
import CrudManager from "../../components/CrudManager"
import { getRooms, createRoom, updateRoom, deleteRoom } from "../../services/roomsService"
import { showError, extractErrorMessage } from "../../utils/alerts"

/**
 * Flujo 1 — Gestión de Salas — rol Administrador
 */
function Salas() {
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(true)

  const loadRooms = useCallback(async () => {
    setLoading(true)
    try {
      const data = await getRooms()
      setRooms(Array.isArray(data) ? data : data?.rooms || data?.data || [])
    } catch (err) {
      showError("No se pudieron cargar las salas", extractErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadRooms()
  }, [loadRooms])

  const columns = [
    { key: "name", label: "Nombre" },
    { key: "location", label: "Ubicación" },
    { key: "capacity", label: "Capacidad" },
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
    { name: "name", label: "Nombre de la Sala", type: "text", required: true, minLength: 3, colSize: 12 },
    { name: "description", label: "Descripción", type: "textarea", required: true, minLength: 5, colSize: 12 },
    { name: "capacity", label: "Capacidad", type: "number", numeric: true, required: true, min: 1, colSize: 6 },
    { name: "location", label: "Ubicación", type: "text", required: true, colSize: 6 },
    { name: "observation", label: "Observación", type: "textarea", colSize: 12 },
    { name: "image_url", label: "URL de Imagen", type: "text", colSize: 12 },
    { name: "status", label: "Estado", type: "checkbox", checkboxLabel: "Activa", colSize: 6 },
  ]

  return (
    <>
      <div className="welcome-banner">
        <div className="welcome-text">
          <h2>Gestión de Salas</h2>
          <p>Administra las salas e instalaciones disponibles</p>
        </div>
        <div className="welcome-stats-pill">
          <DoorOpen size={16} />
          {rooms.length} salas
        </div>
      </div>

      <CrudManager
        title="Sala"
        icon={<DoorOpen size={20} />}
        columns={columns}
        items={rooms}
        loading={loading}
        fields={fields}
        onCreate={createRoom}
        onUpdate={updateRoom}
        onDelete={deleteRoom}
        onReload={loadRooms}
        emptyMessage="Aún no hay salas registradas."
        addLabel="Nueva Sala"
      />
    </>
  )
}

export default Salas
