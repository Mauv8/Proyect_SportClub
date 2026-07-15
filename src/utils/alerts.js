import Swal from "sweetalert2"

/**
 * Helpers reutilizables de SweetAlert2 para confirmaciones,
 * mensajes de éxito y de error en toda la aplicación.
 */

export function confirmAction({
  title = "¿Estás seguro?",
  text = "Esta acción no se puede deshacer.",
  confirmText = "Sí, continuar",
  cancelText = "Cancelar",
  icon = "warning",
} = {}) {
  return Swal.fire({
    title,
    text,
    icon,
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
    confirmButtonColor: "#F2B705",
    cancelButtonColor: "#6c757d",
    background: "#160D22",
    color: "#FFFFFF",
  }).then((result) => result.isConfirmed)
}

export function showSuccess(title = "¡Listo!", text = "") {
  return Swal.fire({
    title,
    text,
    icon: "success",
    confirmButtonColor: "#F2B705",
    background: "#160D22",
    color: "#FFFFFF",
    timer: 2200,
    timerProgressBar: true,
  })
}

export function showError(title = "Ocurrió un error", text = "") {
  return Swal.fire({
    title,
    text,
    icon: "error",
    confirmButtonColor: "#F2B705",
    background: "#160D22",
    color: "#FFFFFF",
  })
}

/**
 * Extrae un mensaje de error legible desde una respuesta de Axios.
 * El backend a veces retorna, además del mensaje general, un objeto/arreglo
 * "errors" con el detalle por campo (ej: validación de usuarios, deportes, etc.).
 */
export function extractErrorMessage(err, fallback = "No se pudo completar la operación.") {
  const payload = err?.response?.data
  const baseMessage = payload?.message || err?.message || fallback

  if (payload?.errors) {
    const details = Array.isArray(payload.errors)
      ? payload.errors
      : Object.values(payload.errors).flat()
    if (details.length > 0) {
      return `${baseMessage} ${details.join(" ")}`
    }
  }

  return baseMessage
}
