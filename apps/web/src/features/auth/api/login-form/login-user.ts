import { API_BASE } from "../../../../shared/api"

export const loginUser = async (values: { email: string; password: string }) => {
  const response = await fetch(`${API_BASE}/mock/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: values.email,
      pass: values.password,
    }),
  })

  return response
}
