import { Navigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import Loader from "../components/Loader"

/**
 * PrivateRoute — Protege rutas por autenticación y rol
 * @param {string|string[]} requiredRole - "admin" | "coach" | "user" (opcional). Puede ser un arreglo de roles permitidos.
 */
function PrivateRoute({ children, requiredRole }) {
  const { user, loading, getRole } = useAuth()

  if (loading) return <Loader />

  if (!user) return <Navigate to="/login" replace />

  const role = getRole()
  const allowedRoles = Array.isArray(requiredRole) ? requiredRole : requiredRole ? [requiredRole] : null

  if (allowedRoles && !allowedRoles.includes(role)) {
    if (role === "admin")  return <Navigate to="/admin/dashboard"  replace />
    if (role === "coach")  return <Navigate to="/coach/dashboard"  replace />
    if (role === "user")   return <Navigate to="/user/dashboard"   replace />
    return <Navigate to="/" replace />
  }

  return children
}

export default PrivateRoute
