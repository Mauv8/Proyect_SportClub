import { useEffect, useState, useCallback } from "react"
import { Dumbbell } from "lucide-react"
import CrudManager from "../../components/CrudManager"
import { getSports, createSport, updateSport, deleteSport } from "../../services/sportsService"
import { showError, extractErrorMessage } from "../../utils/alerts"

/**
 * Flujo 4 — Gestión de Deportes — rol Administrador
 */
function Deportes() {
  const [sports, setSports] = useState([])
  const [loading, setLoading] = useState(true)

  const loadSports = useCallback(async () => {
    setLoading(true)
    try {
      const data = await getSports()
      setSports(Array.isArray(data) ? data : data?.sports || data?.data || [])
    } catch (err) {
      showError("No se pudieron cargar los deportes", extractErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadSports()
  }, [loadSports])

  const columns = [
    { key: "name", label: "Nombre" },
    { key: "objective", label: "Objetivo" },
    { key: "duration", label: "Duración (min)" },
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
    { name: "name", label: "Nombre del Deporte", type: "text", required: true, minLength: 3, colSize: 12 },
    { name: "objective", label: "Objetivo", type: "textarea", required: true, minLength: 5, colSize: 12 },
    { name: "duration", label: "Duración (minutos)", type: "number", numeric: true, required: true, min: 1, colSize: 6 },
    { name: "status", label: "Estado", type: "checkbox", checkboxLabel: "Activo", colSize: 6 },
  ]

  return (
    <>
      <div className="welcome-banner">
        <div className="welcome-text">
          <h2>Gestión de Deportes</h2>
          <p>Administra la oferta deportiva del club</p>
        </div>
        <div className="welcome-stats-pill">
          <Dumbbell size={16} />
          {sports.length} deportes
        </div>
      </div>

      <CrudManager
        title="Deporte"
        icon={<Dumbbell size={20} />}
        columns={columns}
        items={sports}
        loading={loading}
        fields={fields}
        onCreate={createSport}
        onUpdate={updateSport}
        onDelete={deleteSport}
        onReload={loadSports}
        emptyMessage="Aún no hay deportes registrados."
        addLabel="Nuevo Deporte"
      />
    </>
  )
}

export default Deportes
