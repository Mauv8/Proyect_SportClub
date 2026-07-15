import api from "./api"

/**
 * Flujos 5 y 6 — Mis Clases / Mi Horario (rol Coach)
 * Endpoints: /api/coach/*
 */
export async function getCoachDashboard() {
  const response = await api.get("/coach/dashboard")
  return response.data
}

export async function getMyClasses() {
  const response = await api.get("/coach/my-classes")
  return response.data
}

export async function getMySchedules() {
  const response = await api.get("/coach/my-schedules")
  return response.data
}

export async function getMyRooms() {
  const response = await api.get("/coach/my-rooms")
  return response.data
}
