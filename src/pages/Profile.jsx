import { useState, useEffect } from "react"
import { User, Mail, Calendar, Save, Lock, KeyRound } from "lucide-react"
import { useAuth } from "../context/AuthContext"
import { getMe, updateMe, changePassword } from "../services/authService"
import { showSuccess, showError, extractErrorMessage } from "../utils/alerts"

const roleLabels = { admin: "Administrador", coach: "Entrenador", user: "Socio" }

/**
 * Flujo 10 — Mi Perfil (disponible para todos los roles)
 * Consume:
 *  - GET  /api/auth/me            (cargar datos)
 *  - PUT  /api/auth/me            (editar full_name, email, birth_date)
 *  - PUT  /api/auth/me/password   (cambiar contraseña, requiere la actual)
 */
function Profile() {
  const { user, updateUserData, getRole } = useAuth()
  const role = getRole()

  const [form, setForm] = useState({ full_name: "", email: "", birth_date: "" })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [errors, setErrors] = useState({})

  const [pwForm, setPwForm] = useState({ current_password: "", new_password: "", confirm_password: "" })
  const [pwErrors, setPwErrors] = useState({})
  const [changingPw, setChangingPw] = useState(false)

  useEffect(() => {
    let active = true
    async function loadProfile() {
      try {
        const me = await getMe()
        if (active && me) {
          setForm({
            full_name: me.full_name || "",
            email: me.email || "",
            birth_date: me.birth_date ? me.birth_date.slice(0, 10) : "",
          })
        }
      } catch {
        if (active && user) {
          setForm({
            full_name: user.full_name || "",
            email: user.email || "",
            birth_date: user.birth_date ? user.birth_date.slice(0, 10) : "",
          })
        }
      } finally {
        if (active) setLoading(false)
      }
    }
    loadProfile()
    return () => { active = false }
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }))
  }

  const validate = () => {
    const e = {}
    if (!form.full_name.trim()) e.full_name = "El nombre es obligatorio"
    if (!form.email) e.email = "El correo es obligatorio"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Correo inválido"
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setSaving(true)
    try {
      const updated = await updateMe({
        full_name: form.full_name,
        email: form.email,
        birth_date: form.birth_date || null,
      })
      updateUserData({ ...user, ...updated })
      showSuccess("Perfil actualizado", "Tus datos se guardaron correctamente.")
    } catch (err) {
      showError("No se pudo actualizar", extractErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  const handlePwChange = (e) => {
    const { name, value } = e.target
    setPwForm((prev) => ({ ...prev, [name]: value }))
    if (pwErrors[name]) setPwErrors((prev) => ({ ...prev, [name]: "" }))
  }

  const validatePw = () => {
    const e = {}
    if (!pwForm.current_password) e.current_password = "Ingresa tu contraseña actual"
    if (!pwForm.new_password) e.new_password = "La nueva contraseña es obligatoria"
    else if (pwForm.new_password.length < 8) e.new_password = "Mínimo 8 caracteres"
    if (pwForm.confirm_password !== pwForm.new_password) e.confirm_password = "Las contraseñas no coinciden"
    return e
  }

  const handlePwSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validatePw()
    if (Object.keys(validationErrors).length > 0) {
      setPwErrors(validationErrors)
      return
    }

    setChangingPw(true)
    try {
      await changePassword(pwForm)
      setPwForm({ current_password: "", new_password: "", confirm_password: "" })
      showSuccess("Contraseña actualizada")
    } catch (err) {
      showError("No se pudo cambiar la contraseña", extractErrorMessage(err))
    } finally {
      setChangingPw(false)
    }
  }

  const displayName = form.full_name || user?.full_name || "Usuario"
  const initials = displayName.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)

  return (
    <>
      <div className="welcome-banner">
        <div className="welcome-text">
          <h2>Mi Perfil</h2>
          <p>Actualiza tu información personal</p>
        </div>
        <div className="welcome-stats-pill">
          <User size={16} />
          {roleLabels[role] || "Usuario"}
        </div>
      </div>

      <div className="db-grid-1-2">
        <div className="db-card">
          <div className="profile-quick-panel">
            <div className="profile-avatar-wrapper">
              <div className="profile-avatar">{initials}</div>
              <div className="profile-avatar-active"></div>
            </div>
            <h3>{displayName}</h3>
            <p className="profile-role">{roleLabels[role] || "Usuario"}</p>
            <div className="profile-meta-list">
              <div className="profile-meta-item">
                <span className="meta-label">Email</span>
                <span className="meta-value">{form.email}</span>
              </div>
              <div className="profile-meta-item">
                <span className="meta-label">Rol</span>
                <span className="meta-value">{roleLabels[role] || "Usuario"}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="db-card">
          <h3 className="db-card-title">
            <User size={20} /> Editar Información
          </h3>

          {loading ? (
            <p style={{ color: "var(--text-muted)" }}>Cargando datos del perfil...</p>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="full_name">Nombre Completo</label>
                <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
                  <User size={18} style={{ position: "absolute", left: "15px", color: "var(--text-muted)" }} />
                  <input
                    type="text"
                    id="full_name"
                    name="full_name"
                    className={`form-input ${errors.full_name ? "is-invalid" : ""}`}
                    style={{ paddingLeft: "45px" }}
                    value={form.full_name}
                    onChange={handleChange}
                  />
                </div>
                {errors.full_name && <span className="error-message">{errors.full_name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email">Correo Electrónico</label>
                <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
                  <Mail size={18} style={{ position: "absolute", left: "15px", color: "var(--text-muted)" }} />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className={`form-input ${errors.email ? "is-invalid" : ""}`}
                    style={{ paddingLeft: "45px" }}
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="birth_date">Fecha de Nacimiento</label>
                <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
                  <Calendar size={18} style={{ position: "absolute", left: "15px", color: "var(--text-muted)" }} />
                  <input
                    type="date"
                    id="birth_date"
                    name="birth_date"
                    className="form-input"
                    style={{ paddingLeft: "45px" }}
                    value={form.birth_date}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <button type="submit" className="btn-auth" disabled={saving} style={{ maxWidth: "260px" }}>
                {saving ? "Guardando..." : <><Save size={18} /> Guardar Cambios</>}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Cambio de contraseña — endpoint independiente, requiere contraseña actual */}
      <div className="db-card">
        <h3 className="db-card-title">
          <KeyRound size={20} /> Cambiar Contraseña
        </h3>
        <form onSubmit={handlePwSubmit} noValidate style={{ maxWidth: "480px" }}>
          <div className="form-group">
            <label htmlFor="current_password">Contraseña Actual</label>
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <Lock size={18} style={{ position: "absolute", left: "15px", color: "var(--text-muted)" }} />
              <input
                type="password"
                id="current_password"
                name="current_password"
                className={`form-input ${pwErrors.current_password ? "is-invalid" : ""}`}
                style={{ paddingLeft: "45px" }}
                value={pwForm.current_password}
                onChange={handlePwChange}
              />
            </div>
            {pwErrors.current_password && <span className="error-message">{pwErrors.current_password}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="new_password">Nueva Contraseña</label>
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <Lock size={18} style={{ position: "absolute", left: "15px", color: "var(--text-muted)" }} />
              <input
                type="password"
                id="new_password"
                name="new_password"
                className={`form-input ${pwErrors.new_password ? "is-invalid" : ""}`}
                style={{ paddingLeft: "45px" }}
                value={pwForm.new_password}
                onChange={handlePwChange}
              />
            </div>
            {pwErrors.new_password && <span className="error-message">{pwErrors.new_password}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="confirm_password">Confirmar Nueva Contraseña</label>
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <Lock size={18} style={{ position: "absolute", left: "15px", color: "var(--text-muted)" }} />
              <input
                type="password"
                id="confirm_password"
                name="confirm_password"
                className={`form-input ${pwErrors.confirm_password ? "is-invalid" : ""}`}
                style={{ paddingLeft: "45px" }}
                value={pwForm.confirm_password}
                onChange={handlePwChange}
              />
            </div>
            {pwErrors.confirm_password && <span className="error-message">{pwErrors.confirm_password}</span>}
          </div>

          <button type="submit" className="btn-auth" disabled={changingPw} style={{ maxWidth: "260px" }}>
            {changingPw ? "Actualizando..." : <><KeyRound size={18} /> Cambiar Contraseña</>}
          </button>
        </form>
      </div>
    </>
  )
}

export default Profile
