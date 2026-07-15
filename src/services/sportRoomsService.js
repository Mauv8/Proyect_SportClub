import api from "./api"

/**
 * Flujo 2 — Gestión de Asignaciones (Deporte + Sala + Coach) (rol Administrador)
 * Endpoints: /api/sport-rooms
 */
export async function getSportRooms() {
  const response = await api.get("/sport-rooms")
  return response.data
}

export async function getSportRoom(id) {
  const response = await api.get(`/sport-rooms/${id}`)
  return response.data
}

export async function createSportRoom(data) {
  const response = await api.post("/sport-rooms", data)
  return response.data
}

export async function updateSportRoom(id, data) {
  const response = await api.put(`/sport-rooms/${id}`, data)
  return response.data
}

export async function deleteSportRoom(id) {
  const response = await api.delete(`/sport-rooms/${id}`)
  return response.data
}
