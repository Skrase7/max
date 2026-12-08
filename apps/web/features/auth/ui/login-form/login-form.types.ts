import { z } from "zod"

export const schema = z.object({
  email: z.string().min(1, "Введите электронную почту").email("Введите корректный адрес почты"),
  password: z.string().min(1, "Введите пароль"),
})

export interface LoginResponse {
  result: {
    accessToken: string
  }
}

export type FormFields = z.infer<typeof schema>
