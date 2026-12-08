import { z } from "zod"

export const schema = z.object({
  email: z.string().email(),
  password: z.string().min(1, "Enter your password"),
})

export interface LoginResponse {
  result: {
    accessToken: string
  }
}

export type FormFields = z.infer<typeof schema>
