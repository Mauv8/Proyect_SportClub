import api from "./api"

/**
 * Flujo 3 — Gestión de Horarios (rol Administrador)
 * Endpoints: /api/class-schedules
 */
export async function getClassSchedules() {
  const response = await api.get("/class-schedules")
  return response.data
}

export async function getClassSchedule(id) {
  const response = await api.get(`/class-schedules/${id}`)
  return response.data
}

export async function createClassSchedule(data) {
  const response = await api.post("/class-schedules", data)
  return response.data
}

export async function updateClassSchedule(id, data) {
  const response = await api.put(`/class-schedules/${id}`, data)
  return response.data
}

export async function deleteClassSchedule(id) {
  const response = await api.delete(`/class-schedules/${id}`)
  return response.data
}
