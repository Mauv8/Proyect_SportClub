import axios from "axios"

// La URL base se toma de la variable de entorno VITE_API_URL (ver .env.example).
// En desarrollo local por defecto usa http://localhost:3000/api.
const baseURL = import.meta.env.VITE_API_URL || "http://localhost:3000/api"

const api = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
})

// Interceptor: agrega el token JWT en cada petición protegida
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("sc_token")
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Interceptor de respuesta: manejo global de errores 401 + desenvuelve el
// formato estándar del backend { ok, message, data } para que los servicios
// trabajen directamente con el "data" real (confirmado en utils/api-response.js
// del backend: toda respuesta exitosa llega como { ok: true, message, data }).
api.interceptors.response.use(
  (response) => {
    if (response?.data && typeof response.data === "object" && "ok" in response.data && "data" in response.data) {
      response.data = response.data.data
    }
    return response
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("sc_token")
      localStorage.removeItem("sc_user")
      window.location.href = "/login"
    }
    return Promise.reject(error)
  }
)

export default api
