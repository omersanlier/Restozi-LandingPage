import axios, { AxiosError } from "axios"

/**
 * Restozi-Frontend ile aynı kural: env boşsa dev'de Vite proxy'si (/api),
 * prod'da VITE_API_BASE_URL mutlak origin olarak verilir.
 */
const baseURL = import.meta.env.VITE_API_BASE_URL?.trim() || "/api"

export const api = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
})

interface ProblemDetails {
  title?: string
  detail?: string
  errors?: Record<string, string[]>
}

/** RFC7807 ProblemDetails ve ağ hatalarını Türkçe mesaja çevirir. */
export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof AxiosError) {
    if (!error.response) {
      return "Sunucuya ulaşılamadı. İnternet bağlantınızı kontrol edin."
    }
    const data = error.response.data as ProblemDetails | undefined
    if (data?.errors) {
      const first = Object.values(data.errors).flat()[0]
      if (first) return first
    }
    if (data?.title) return data.title
    if (data?.detail) return data.detail
  }
  return fallback
}
