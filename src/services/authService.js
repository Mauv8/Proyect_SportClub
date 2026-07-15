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

/**
 * Me — GET /api/auth/me
 * Retorna los datos del usuario autenticado
 */
export async function getMe() {
  const response = await api.get("/auth/me")
  return response.data
}

/**
 * Actualizar Mi Perfil — PUT /api/auth/me
 * Campos permitidos por el backend: full_name, email, birth_date, metadata
 */
export async function updateMe(data) {
  const response = await api.put("/auth/me", data)
  return response.data
}

/**
 * Cambiar contraseña — PUT /api/auth/me/password
 * Requiere: current_password, new_password, confirm_password
 */
export async function changePassword(data) {
  const response = await api.put("/auth/me/password", data)
  return response.data
}
