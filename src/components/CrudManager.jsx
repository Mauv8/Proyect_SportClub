import { useState } from "react"
import { Modal, Form, Row, Col } from "react-bootstrap"
import { Plus, Pencil, Trash2 } from "lucide-react"
import { confirmAction, showSuccess, showError, extractErrorMessage } from "../utils/alerts"

/**
 * Componente reutilizable de Gestión CRUD.
 * Se usa en los módulos de Administración: Usuarios, Deportes, Salas,
 * Asignaciones y Horarios. Encapsula:
 *  - Tabla de datos
 *  - Modal (React-Bootstrap) para crear/editar
 *  - Confirmaciones y mensajes (SweetAlert2)
 *  - Refresco automático de la interfaz sin recargar la página
 *
 * Props:
 *  title, icon          -> encabezado de la tarjeta
 *  columns              -> [{ key, label, render(row) }]
 *  items                -> arreglo de datos ya cargados por el padre
 *  loading               -> boolean de carga
 *  fields                -> [{ name, label, type, required, options, placeholder, colSize }]
 *  getRowId(row)         -> id de la fila (default row.id)
 *  onCreate(values)      -> Promise
 *  onUpdate(id, values)  -> Promise
 *  onDelete(id)          -> Promise
 *  onReload()            -> Promise, se llama tras cada operación exitosa
 *  emptyMessage          -> texto cuando no hay datos
 *  addLabel              -> texto del botón "Agregar"
 */
function CrudManager({
  title,
  icon,
  columns,
  items = [],
  loading = false,
  fields = [],
  getRowId = (row) => row.id,
  onCreate,
  onUpdate,
  onDelete,
  onReload,
  emptyMessage = "No hay registros para mostrar.",
  addLabel = "Agregar",
}) {
  const [showModal, setShowModal] = useState(false)
  const [editingRow, setEditingRow] = useState(null)
  const [formValues, setFormValues] = useState({})
  const [formErrors, setFormErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const buildInitialValues = (row) => {
    const values = {}
    fields.forEach((f) => {
      if (row) {
        values[f.name] = row[f.name] ?? ""
      } else {
        values[f.name] = f.type === "checkbox" ? true : ""
      }
    })
    return values
  }

  const openCreate = () => {
    setEditingRow(null)
    setFormValues(buildInitialValues(null))
    setFormErrors({})
    setShowModal(true)
  }

  const openEdit = (row) => {
    setEditingRow(row)
    setFormValues(buildInitialValues(row))
    setFormErrors({})
    setShowModal(true)
  }

  const closeModal = () => {
    if (submitting) return
    setShowModal(false)
  }

  const handleFieldChange = (field, value) => {
    setFormValues((prev) => ({ ...prev, [field.name]: value }))
    if (formErrors[field.name]) {
      setFormErrors((prev) => ({ ...prev, [field.name]: "" }))
    }
  }

  const visibleFields = fields.filter((f) => !(f.hiddenOnEdit && editingRow))

  const validate = () => {
    const errors = {}
    visibleFields.forEach((f) => {
      const isRequired = f.requiredOnCreateOnly ? !editingRow : f.required
      const val = formValues[f.name]

      if (isRequired && f.type !== "checkbox") {
        if (val === undefined || val === null || val === "") {
          errors[f.name] = "Este campo es obligatorio"
          return
        }
      }

      if (val !== undefined && val !== null && val !== "") {
        if (f.minLength && String(val).trim().length < f.minLength) {
          errors[f.name] = `Debe tener al menos ${f.minLength} caracteres`
        } else if (f.min !== undefined && Number(val) < f.min) {
          errors[f.name] = `El valor mínimo permitido es ${f.min}`
        }
      }
    })
    return errors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errors = validate()
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      return
    }

    setSubmitting(true)
    try {
      // Convierte valores numéricos cuando el campo es tipo "number" o "select" numérico
      const payload = {}
      visibleFields.forEach((f) => {
        let val = formValues[f.name]
        if (f.omitIfEmpty && (val === "" || val === undefined || val === null)) {
          return
        }
        if (f.type === "number" || f.numeric) {
          val = val === "" ? null : Number(val)
        }
        payload[f.name] = val
      })

      if (editingRow) {
        await onUpdate(getRowId(editingRow), payload)
        await showSuccess("Actualizado", `${title} se actualizó correctamente.`)
      } else {
        await onCreate(payload)
        await showSuccess("Creado", `${title} se creó correctamente.`)
      }

      setShowModal(false)
      if (onReload) await onReload()
    } catch (err) {
      showError("No se pudo guardar", extractErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (row) => {
    const confirmed = await confirmAction({
      title: "¿Eliminar registro?",
      text: "Esta acción no se puede deshacer.",
      confirmText: "Sí, eliminar",
      icon: "warning",
    })
    if (!confirmed) return

    try {
      await onDelete(getRowId(row))
      await showSuccess("Eliminado", "El registro se eliminó correctamente.")
      if (onReload) await onReload()
    } catch (err) {
      showError("No se pudo eliminar", extractErrorMessage(err))
    }
  }

  return (
    <div className="db-card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <h3 className="db-card-title" style={{ marginBottom: 0 }}>
          {icon} {title}
        </h3>
        <button className="btn-class-action" onClick={openCreate} type="button">
          <Plus size={16} style={{ marginRight: "0.35rem", verticalAlign: "-2px" }} />
          {addLabel}
        </button>
      </div>

      <div className="table-responsive">
        <table className="db-table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key}>{col.label}</th>
              ))}
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={columns.length + 1} style={{ color: "var(--text-muted)" }}>
                  Cargando...
                </td>
              </tr>
            )}
            {!loading && items.length === 0 && (
              <tr>
                <td colSpan={columns.length + 1} style={{ color: "var(--text-muted)" }}>
                  {emptyMessage}
                </td>
              </tr>
            )}
            {!loading &&
              items.map((row) => (
                <tr key={getRowId(row)}>
                  {columns.map((col) => (
                    <td key={col.key}>{col.render ? col.render(row) : row[col.key]}</td>
                  ))}
                  <td>
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <button className="btn-action-edit" type="button" onClick={() => openEdit(row)}>
                        <Pencil size={14} /> Editar
                      </button>
                      <button className="btn-action-delete" type="button" onClick={() => handleDelete(row)}>
                        <Trash2 size={14} /> Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {/* Modal de Creación / Edición — React-Bootstrap */}
      <Modal show={showModal} onHide={closeModal} centered>
        <Form onSubmit={handleSubmit} noValidate>
          <Modal.Header closeButton>
            <Modal.Title>{editingRow ? `Editar ${title}` : `Nuevo/a ${title}`}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Row>
              {visibleFields.map((f) => (
                <Col md={f.colSize || 12} key={f.name} className="mb-3">
                  <Form.Group>
                    <Form.Label>{f.label}</Form.Label>

                    {f.type === "select" ? (
                      <Form.Select
                        value={formValues[f.name] ?? ""}
                        onChange={(e) => handleFieldChange(f, e.target.value)}
                        isInvalid={!!formErrors[f.name]}
                      >
                        <option value="">Selecciona...</option>
                        {(f.options || []).map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </Form.Select>
                    ) : f.type === "textarea" ? (
                      <Form.Control
                        as="textarea"
                        rows={f.rows || 3}
                        value={formValues[f.name] ?? ""}
                        placeholder={f.placeholder}
                        onChange={(e) => handleFieldChange(f, e.target.value)}
                        isInvalid={!!formErrors[f.name]}
                      />
                    ) : f.type === "checkbox" ? (
                      <Form.Check
                        type="switch"
                        label={f.checkboxLabel || "Activo"}
                        checked={!!formValues[f.name]}
                        onChange={(e) => handleFieldChange(f, e.target.checked)}
                      />
                    ) : (
                      <Form.Control
                        type={f.type || "text"}
                        value={formValues[f.name] ?? ""}
                        placeholder={f.placeholder}
                        onChange={(e) => handleFieldChange(f, e.target.value)}
                        isInvalid={!!formErrors[f.name]}
                        step={f.step}
                        min={f.min}
                        minLength={f.minLength}
                      />
                    )}

                    {formErrors[f.name] && (
                      <Form.Control.Feedback type="invalid" style={{ display: "block" }}>
                        {formErrors[f.name]}
                      </Form.Control.Feedback>
                    )}
                  </Form.Group>
                </Col>
              ))}
            </Row>
          </Modal.Body>
          <Modal.Footer>
            <button type="button" className="btn-secondary" onClick={closeModal} disabled={submitting}>
              Cancelar
            </button>
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? "Guardando..." : "Guardar"}
            </button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  )
}

export default CrudManager
