import { useId } from "react"
import { SubmitHandler, useForm } from "react-hook-form"
import type { LoginResponse } from "../../api/login-form/login-user.types"
import { schema } from "./login-form.schema"
import type { FormFields } from "./login-form.schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { loginUser } from "../../api/login-form/login-user"
import { useRouter } from "next/navigation"

export function useLoginForm() {
  const formId = useId()

  const {
    register,
    reset,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({ resolver: zodResolver(schema) })

  const router = useRouter()

  const handleLogin: SubmitHandler<FormFields> = async (values) => {
    try {
      const response = await loginUser(values)

      if (!response.ok) {
        setError("root", {
          type: "server",
          message:
            response.status === 401
              ? "Неверная электронная почта или пароль."
              : "Не удалось войти. Попробуйте ещё раз.",
        })
        return
      }

      const data: LoginResponse = await response.json()

      localStorage.setItem("accessToken", data.result.accessToken)
      router.replace("/user")
    } catch {
      setError("root", {
        type: "server",
        message: "Не удалось завершить вход. Проверьте соединение и попробуйте ещё раз.",
      })
    }
  }

  return { formId, onSubmit: handleSubmit(handleLogin), register, reset, errors, isSubmitting }
}
