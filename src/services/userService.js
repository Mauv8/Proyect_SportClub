import api from "./api"

/**
 * Gestión de Usuarios (CRUD) — Requisito base obligatoria (rol Administrador)
 * Endpoints: /api/users
 */
export async function getUsers() {
  const response = await api.get("/users")
  return response.data
}

export async function getUser(id) {
  const response = await api.get(`/users/${id}`)
  return response.data
}

export async function createUser(data) {
  const response = await api.post("/users", data)
  return response.data
}

export async function updateUser(id, data) {
  const response = await api.put(`/users/${id}`, data)
  return response.data
}

export async function deleteUser(id) {
  const response = await api.delete(`/users/${id}`)
  return response.data
}
