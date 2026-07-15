import { useEffect, useState, useCallback } from "react"
import { Users } from "lucide-react"
import CrudManager from "../../components/CrudManager"
import { getUsers, createUser, updateUser, deleteUser } from "../../services/userService"
import { showError, extractErrorMessage } from "../../utils/alerts"

const roleOptions = [
  { value: "admin", label: "Administrador" },
  { value: "coach", label: "Coach" },
  { value: "user", label: "Usuario" },
]

/**
 * Base Obligatoria — Gestión de Usuarios (CRUD) — rol Administrador
 */
function Usuarios() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  const loadUsers = useCallback(async () => {
    setLoading(true)
    try {
      const data = await getUsers()
      setUsers(Array.isArray(data) ? data : data?.users || data?.data || [])
    } catch (err) {
      showError("No se pudieron cargar los usuarios", extractErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadUsers()
  }, [loadUsers])

  const columns = [
    { key: "full_name", label: "Nombre" },
    { key: "email", label: "Correo" },
    {
      key: "role",
      label: "Rol",
      render: (row) => (
        <span className={`badge role-${row.role}`}>
          {roleOptions.find((r) => r.value === row.role)?.label || row.role}
        </span>
      ),
    },
    {
      key: "birth_date",
      label: "Fecha de Nacimiento",
      render: (row) => (row.birth_date ? row.birth_date.slice(0, 10) : "—"),
    },
  ]

  const fields = [
    { name: "full_name", label: "Nombre Completo", type: "text", required: true, minLength: 3, colSize: 12 },
    { name: "email", label: "Correo Electrónico", type: "email", required: true, colSize: 12 },
    { name: "role", label: "Rol", type: "select", options: roleOptions, required: true, colSize: 6 },
    { name: "birth_date", label: "Fecha de Nacimiento", type: "date", colSize: 6 },
    {
      name: "password",
      label: "Contraseña",
      type: "password",
      requiredOnCreateOnly: true,
      omitIfEmpty: true,
      minLength: 8,
      placeholder: "Dejar en blanco para no cambiarla",
      colSize: 12,
    },
  ]

  return (
    <>
      <div className="welcome-banner">
        <div className="welcome-text">
          <h2>Gestión de Usuarios</h2>
          <p>Administra las cuentas del sistema (Administradores, Coaches y Socios)</p>
        </div>
        <div className="welcome-stats-pill">
          <Users size={16} />
          {users.length} usuarios
        </div>
      </div>

      <CrudManager
        title="Usuario"
        icon={<Users size={20} />}
        columns={columns}
        items={users}
        loading={loading}
        fields={fields}
        onCreate={createUser}
        onUpdate={updateUser}
        onDelete={deleteUser}
        onReload={loadUsers}
        emptyMessage="Aún no hay usuarios registrados."
        addLabel="Nuevo Usuario"
      />
    </>
  )
}

export default Usuarios
