import api from "./api"

/**
 * Flujo 7 — Clases Disponibles (rol Usuario)
 * Endpoints: /api/member/*
 */
export async function getMemberDashboard() {
  const response = await api.get("/member/dashboard")
  return response.data
}

export async function getAvailableClasses() {
  const response = await api.get("/member/classes")
  return response.data
}

export async function getAvailableClass(id) {
  const response = await api.get(`/member/classes/${id}`)
  return response.data
}

export async function getMemberSports() {
  const response = await api.get("/member/sports")
  return response.data
}

export async function getMemberRooms() {
  const response = await api.get("/member/rooms")
  return response.data
}
