import api from "./api"

/**
 * Flujo 1 — Gestión de Salas (rol Administrador)
 * Endpoints: /api/rooms
 */
export async function getRooms() {
  const response = await api.get("/rooms")
  return response.data
}

export async function getRoom(id) {
  const response = await api.get(`/rooms/${id}`)
  return response.data
}

export async function createRoom(data) {
  const response = await api.post("/rooms", data)
  return response.data
}

export async function updateRoom(id, data) {
  const response = await api.put(`/rooms/${id}`, data)
  return response.data
}

export async function deleteRoom(id) {
  const response = await api.delete(`/rooms/${id}`)
  return response.data
}
