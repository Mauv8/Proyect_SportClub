import api from "./api"

/**
 * Flujos 8 y 9 — Crear Reserva / Mis Reservas / Cancelar Reserva (rol Usuario)
 * Endpoints: /api/reservations
 */
export async function getReservations() {
  const response = await api.get("/reservations")
  return response.data
}

export async function getMyReservations() {
  const response = await api.get("/reservations/my-reservations")
  return response.data
}

export async function createReservation(data) {
  // data: { class_schedule_id }
  const response = await api.post("/reservations", data)
  return response.data
}

export async function cancelReservation(id) {
  const response = await api.patch(`/reservations/${id}/cancel`)
  return response.data
}
