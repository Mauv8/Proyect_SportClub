import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Mail, Lock, LogIn, AlertCircle } from "lucide-react"
import { useAuth } from "../context/AuthContext"
import { loginUser } from "../services/authService"

function Login() {
  const { login } = useAuth()
  const navigate   = useNavigate()

  const [form, setForm]       = useState({ email: "", password: "" })
  const [errors, setErrors]   = useState({})
  const [loading, setLoading] = useState(false)
  const [feedback, setFeedback] = useState(null) // { type: "error"|"success", msg }

  const validate = () => {
    const e = {}
    if (!form.email)    e.email    = "El correo es obligatorio"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
                        e.email    = "Ingresa un correo válido"
    if (!form.password) e.password = "La contraseña es obligatoria"
    else if (form.password.length < 6)
                        e.password = "Mínimo 6 caracteres"
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }))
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
      const data = await loginUser(form)

      if (data.token) {
        login(data.user || data, data.token)
        const role = (data.user?.role || data.role || "user").toLowerCase()
        navigate(`/${role}/dashboard`, { replace: true })
      } else {
        setFeedback({ type: "error", msg: data.message || "Credenciales incorrectas" })
      }
    } catch (err) {
      setFeedback({
        type: "error",
        msg: err?.response?.data?.message || "Error de conexión. Verifica que el servidor esté activo.",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page-wrapper">
      <article className="auth-card">
        {/* ── HEADER ── */}
        <header className="auth-header">
          <Link to="/" className="logo-container" style={{ justifyContent: "center", marginBottom: "1.5rem" }}>
            <img
              src="/logo_empresa_letra_v1.png"
              alt="SportClub Logo"
              className="logo-img"
              onError={(e) => {
                e.target.style.display = "none"
              }}
            />
          </Link>
          <p className="auth-subtitle">Ingresa tus credenciales para acceder</p>
        </header>

        {/* ── FEEDBACK ── */}
        {feedback && (
          <div className={`feedback-box ${feedback.type}`} style={{ display: "flex" }}>
            <AlertCircle size={18} />
            {feedback.msg}
          </div>
        )}

        {/* ── FORMULARIO ── */}
        <form id="form-login" onSubmit={handleSubmit} noValidate>
          {/* Email */}
          <div className="form-group">
            <label htmlFor="email-login">Correo Electrónico</label>
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <Mail size={18} style={{ position: "absolute", left: "15px", color: "var(--text-muted)", zIndex: 1 }} />
              <input
                type="email"
                id="email-login"
                name="email"
                className={`form-input ${errors.email ? "is-invalid" : ""}`}
                placeholder="ejemplo@correo.com"
                style={{ paddingLeft: "45px" }}
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          {/* Password */}
          <div className="form-group">
            <label htmlFor="password-login">Contraseña</label>
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <Lock size={18} style={{ position: "absolute", left: "15px", color: "var(--text-muted)", zIndex: 1 }} />
              <input
                type="password"
                id="password-login"
                name="password"
                className={`form-input ${errors.password ? "is-invalid" : ""}`}
                placeholder="••••••••"
                style={{ paddingLeft: "45px" }}
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>
            {errors.password && <span className="error-message">{errors.password}</span>}
          </div>

          {/* Submit */}
          <button type="submit" className="btn-auth" disabled={loading}>
            {loading ? "Verificando..." : <><LogIn size={18} /> Ingresar</>}
          </button>

          {/* Links auxiliares */}
          <div className="auth-links">
            <Link to="/" className="auth-link">Volver al inicio</Link>
            <Link to="/register" className="auth-link">Crear cuenta</Link>
          </div>
        </form>
      </article>
    </div>
  )
}

export default Login
