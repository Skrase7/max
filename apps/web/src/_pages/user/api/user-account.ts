import { API_BASE } from "../../../shared/api"

export function fetchUserAccount(token: string, signal: AbortSignal) {
  const options = {
    headers: { Authorization: `Bearer ${token}` },
    signal,
  }

  return Promise.all([
    fetch(`${API_BASE}/mock/users/me`, options),
    fetch(`${API_BASE}/mock/users/me/settings`, options),
  ])
}
