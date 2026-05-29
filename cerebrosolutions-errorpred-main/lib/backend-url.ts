const RAW_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.API_BASE_URL ||
  'http://localhost:4000'

const BASE_URL = RAW_BASE_URL.replace(/\/$/, '')

export const API_V1_BASE = `${BASE_URL}/api/v1`

export function buildApiUrl(path: string) {
  if (!path) {
    return API_V1_BASE
  }

  if (path.startsWith('/')) {
    return `${API_V1_BASE}${path}`
  }

  return `${API_V1_BASE}/${path}`
}
