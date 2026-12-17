"use client"

import { type SubmitHandler, useForm } from "react-hook-form"
import { useId } from "react"

import { type LoginResponse, schema, type FormFields } from "./login-form.types"
import { Button, Input } from "@repo/ui"
import { zodResolver } from "@hookform/resolvers/zod"
import styles from "./login-form.module.scss"
import { useRouter } from "next/navigation"
import { API_BASE } from "../../../../shared/api"

export const LoginForm = () => {
  const formId = useId()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({ resolver: zodResolver(schema) })

  const router = useRouter()

  const handleLogin: SubmitHandler<FormFields> = async (values) => {
    try {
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

  return (
    <form
      className={styles.form}
      noValidate
      onSubmit={handleSubmit(handleLogin)}
      aria-labelledby={`${formId}-title`}
    >
      <header className={styles.header}>
        <span className={styles.brand}>MAX</span>
        <h2 id={`${formId}-title`} className={styles.title}>
          Авторизация
        </h2>
        <p className={styles.description}>Войдите в рабочее пространство команды.</p>
      </header>

      <Input
        {...register("email")}
        label="Электронная почта"
        type="email"
        placeholder="Введите электронную почту"
        autoComplete="username"
        required
        error={errors.email?.message}
      />
      <Input
        {...register("password")}
        label="Пароль"
        type="password"
        placeholder="Введите пароль"
        autoComplete="current-password"
        required
        error={errors.password?.message}
      />

      {errors.root && (
        <div className={styles.formError} role="alert">
          {errors.root.message}
        </div>
      )}
      <Button className={styles.submit} disabled={isSubmitting} type="submit" size="l" fullWidth>
        {isSubmitting ? "Вход..." : "Войти"}
      </Button>
    </form>
  )
}
