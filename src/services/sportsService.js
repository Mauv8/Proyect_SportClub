import api from "./api"

/**
 * Flujo 4 — Gestión de Deportes (rol Administrador)
 * Endpoints: /api/sports
 */
export async function getSports() {
  const response = await api.get("/sports")
  return response.data
}

export async function getSport(id) {
  const response = await api.get(`/sports/${id}`)
  return response.data
}

export async function createSport(data) {
  const response = await api.post("/sports", data)
  return response.data
}

export async function updateSport(id, data) {
  const response = await api.put(`/sports/${id}`, data)
  return response.data
}

export async function deleteSport(id) {
  const response = await api.delete(`/sports/${id}`)
  return response.data
}
