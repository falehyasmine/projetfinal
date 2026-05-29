// lib/fetchWithRefresh.ts
// Utilitaire fetch qui gère automatiquement le refresh token sur 401

export async function fetchWithRefresh(input: RequestInfo, init?: RequestInit): Promise<Response> {
  let response = await fetch(input, init)

  if (response.status !== 401) {
    return response
  }

  // Tente de refresh le token
  const refreshRes = await fetch('/api/auth/refresh', { method: 'POST' })
  if (refreshRes.ok) {
    // Rejoue la requête initiale après refresh
    response = await fetch(input, init)
    return response
  } else {
    // Si le refresh échoue, déconnecte l'utilisateur
    window.location.href = '/login'
    throw new Error('Session expirée, veuillez vous reconnecter.')
  }
}
