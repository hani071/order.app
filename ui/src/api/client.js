const API_BASE = import.meta.env.VITE_API_BASE_URL ?? ''

/**
 * @param {string} path
 * @param {RequestInit} [options]
 */
export async function apiClient(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })

  if (!response.ok) {
    const error = new Error(`API error: ${response.status}`)
    error.status = response.status
    try {
      error.body = await response.json()
    } catch {
      /* ignore */
    }
    throw error
  }

  if (response.status === 204) {
    return null
  }

  return response.json()
}
