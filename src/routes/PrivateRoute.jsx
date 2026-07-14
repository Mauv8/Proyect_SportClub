import { Navigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import Loader from "../components/Loader"

/**
 * PrivateRoute — Protege rutas por autenticación y rol
 * @param {string} requiredRole - "admin" | "coach" | "user" (opcional)
 */
function PrivateRoute({ children, requiredRole }) {
  const { user, loading, getRole } = useAuth()

  if (loading) return <Loader />

  if (!user) return <Navigate to="/login" replace />

  if (requiredRole && getRole() !== requiredRole) {
    // Redirige al dashboard correcto si el rol no coincide
    const role = getRole()
    if (role === "admin")  return <Navigate to="/admin/dashboard"  replace />
    if (role === "coach")  return <Navigate to="/coach/dashboard"  replace />
    if (role === "user")   return <Navigate to="/user/dashboard"   replace />
    return <Navigate to="/" replace />
  }

  return children
}

export default PrivateRoute
