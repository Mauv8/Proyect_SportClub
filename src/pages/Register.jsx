import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Mail, Lock, User, Calendar, UserPlus, AlertCircle } from "lucide-react"
import { registerUser } from "../services/authService"
import { extractErrorMessage } from "../utils/alerts"

/**
 * Registro de usuario — Requisito base obligatoria
 * POST /api/auth/register
 */
function Register() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    password: "",
    confirmPassword: "",
    birth_date: "",
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [feedback, setFeedback] = useState(null)

  const validate = () => {
    const e = {}
    if (!form.full_name.trim()) e.full_name = "El nombre completo es obligatorio"
    if (!form.email) e.email = "El correo es obligatorio"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Ingresa un correo válido"
    if (!form.password) e.password = "La contraseña es obligatoria"
    else if (form.password.length < 8) e.password = "Mínimo 8 caracteres"
    if (form.confirmPassword !== form.password) e.confirmPassword = "Las contraseñas no coinciden"
    if (!form.birth_date) e.birth_date = "La fecha de nacimiento es obligatoria"
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setLoading(true)
    setFeedback(null)

    try {
      await registerUser({
        full_name: form.full_name,
        email: form.email,
        password: form.password,
        birth_date: form.birth_date,
      })
      setFeedback({ type: "success", msg: "Cuenta creada con éxito. Ahora puedes iniciar sesión." })
      setTimeout(() => navigate("/login"), 1500)
    } catch (err) {
      setFeedback({ type: "error", msg: extractErrorMessage(err, "No se pudo completar el registro.") })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page-wrapper">
      <article className="auth-card">
        <header className="auth-header">
          <Link to="/" className="logo-container" style={{ justifyContent: "center", marginBottom: "1.5rem" }}>
            <img
              src="/logo_empresa_letra_v1.png"
              alt="SportClub Logo"
              className="logo-img"
              onError={(e) => { e.target.style.display = "none" }}
            />
          </Link>
          <p className="auth-subtitle">Crea tu cuenta para comenzar a entrenar</p>
        </header>

        {feedback && (
          <div className={`feedback-box ${feedback.type}`} style={{ display: "flex" }}>
            <AlertCircle size={18} />
            {feedback.msg}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="full_name">Nombre Completo</label>
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <User size={18} style={{ position: "absolute", left: "15px", color: "var(--text-muted)", zIndex: 1 }} />
              <input
                type="text"
                id="full_name"
                name="full_name"
                className={`form-input ${errors.full_name ? "is-invalid" : ""}`}
                placeholder="Ej. Juan Pérez"
                style={{ paddingLeft: "45px" }}
                value={form.full_name}
                onChange={handleChange}
              />
            </div>
            {errors.full_name && <span className="error-message">{errors.full_name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email-register">Correo Electrónico</label>
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <Mail size={18} style={{ position: "absolute", left: "15px", color: "var(--text-muted)", zIndex: 1 }} />
              <input
                type="email"
                id="email-register"
                name="email"
                className={`form-input ${errors.email ? "is-invalid" : ""}`}
                placeholder="ejemplo@correo.com"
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
              <Calendar size={18} style={{ position: "absolute", left: "15px", color: "var(--text-muted)", zIndex: 1 }} />
              <input
                type="date"
                id="birth_date"
                name="birth_date"
                className={`form-input ${errors.birth_date ? "is-invalid" : ""}`}
                style={{ paddingLeft: "45px" }}
                value={form.birth_date}
                onChange={handleChange}
              />
            </div>
            {errors.birth_date && <span className="error-message">{errors.birth_date}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="password-register">Contraseña</label>
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <Lock size={18} style={{ position: "absolute", left: "15px", color: "var(--text-muted)", zIndex: 1 }} />
              <input
                type="password"
                id="password-register"
                name="password"
                className={`form-input ${errors.password ? "is-invalid" : ""}`}
                placeholder="Mínimo 8 caracteres"
                style={{ paddingLeft: "45px" }}
                value={form.password}
                onChange={handleChange}
              />
            </div>
            {errors.password && <span className="error-message">{errors.password}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirmar Contraseña</label>
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <Lock size={18} style={{ position: "absolute", left: "15px", color: "var(--text-muted)", zIndex: 1 }} />
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                className={`form-input ${errors.confirmPassword ? "is-invalid" : ""}`}
                placeholder="Repite tu contraseña"
                style={{ paddingLeft: "45px" }}
                value={form.confirmPassword}
                onChange={handleChange}
              />
            </div>
            {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
          </div>

          <button type="submit" className="btn-auth" disabled={loading}>
            {loading ? "Creando cuenta..." : <><UserPlus size={18} /> Crear Cuenta</>}
          </button>

          <div className="auth-links">
            <Link to="/" className="auth-link">Volver al inicio</Link>
            <Link to="/login" className="auth-link">¿Ya tienes cuenta? Inicia sesión</Link>
          </div>
        </form>
      </article>
    </div>
  )
}

export default Register
