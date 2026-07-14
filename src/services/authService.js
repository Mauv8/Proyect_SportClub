import api from "./api"

/**
 * Login — POST /api/auth/login
 * Retorna { token, user } si el backend responde con éxito
 */
export async function loginUser(data) {
  const response = await api.post("/auth/login", data)
  return response.data
}

/**
 * Register — POST /api/auth/register
 */
export async function registerUser(data) {
  const response = await api.post("/auth/register", data)
  return response.data
}