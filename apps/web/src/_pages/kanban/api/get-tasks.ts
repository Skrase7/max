const API_BASE = "http://localhost:5005"

export const getTasks = async () => {
  const response = await fetch(`${API_BASE}/task`)

  if (!response.ok) {
    throw new Error("Не удалось загрузить задачи")
  }

  return response.json()
}
