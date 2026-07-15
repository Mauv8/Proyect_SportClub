import { createContext, useContext, useState, useEffect } from "react"

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const savedToken = localStorage.getItem("sc_token")
    const savedUser  = localStorage.getItem("sc_user")
    if (savedToken && savedUser) {
      setToken(savedToken)
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = (userData, jwtToken) => {
    setUser(userData)
    setToken(jwtToken)
    localStorage.setItem("sc_token", jwtToken)
    localStorage.setItem("sc_user", JSON.stringify(userData))
  }

  // Permite refrescar los datos del usuario en sesión (ej: tras editar Mi Perfil)
  const updateUserData = (userData) => {
    setUser(userData)
    localStorage.setItem("sc_user", JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem("sc_token")
    localStorage.removeItem("sc_user")
  }

  const getRole = () => {
    if (!user) return null
    return (user.role || user.Role || "").toLowerCase()
  }

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout, getRole, updateUserData }}>
      {children}
    </AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components -- patrón estándar Context + hook en un mismo archivo
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth debe usarse dentro de AuthProvider")
  return ctx
}
