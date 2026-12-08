"use client"

import { type SubmitHandler, useForm } from "react-hook-form"
import { useEffect, useId, useState } from "react"

import { type LoginResponse, schema, type FormFields } from "./login-form.types"
import { Button, IconButton } from "@repo/ui"
import { zodResolver } from "@hookform/resolvers/zod"
import styles from "./login-form.module.scss"
import { useRouter } from "next/navigation"
import { API_BASE } from "../../../../lib/api"

export const LoginForm = () => {
  const formId = useId()
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)

  useEffect(() => {
    const hidePassword = () => setIsPasswordVisible(false)
    window.addEventListener("blur", hidePassword)
    document.addEventListener("visibilitychange", hidePassword)

    return () => {
      window.removeEventListener("blur", hidePassword)
      document.removeEventListener("visibilitychange", hidePassword)
    }
  }, [])
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({ resolver: zodResolver(schema) })

  const router = useRouter()

  const onSubmit: SubmitHandler<FormFields> = async (values) => {
    try {
      const response = await fetch(`${API_BASE}/auth/login`, {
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
              ? "Invalid email or password"
              : "Unable to sign in. Please try again.",
        })
        return
      }

      const data: LoginResponse = await response.json()

      localStorage.setItem("accessToken", data.result.accessToken)
      router.replace("/user")
    } catch {
      setError("root", {
        type: "server",
        message: "Unable to complete sign-in. Please try again.",
      })
    }
  }

  return (
    <form
      className={styles.form}
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      aria-labelledby={`${formId}-title`}
    >
      <header className={styles.header}>
        <span className={styles.brand}>MAX</span>
        <h2 id={`${formId}-title`} className={styles.title}>
          Авторизация
        </h2>
        <p className={styles.description}>В ваше рабочее пространство.</p>
      </header>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={`${formId}-email`}>
          Электронная почта
        </label>
        <input
          {...register("email")}
          className={styles.input}
          id={`${formId}-email`}
          type="email"
          placeholder="you@example.com"
          autoComplete="username"
          required
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? `${formId}-email-error` : undefined}
        />
        {errors.email && (
          <p id={`${formId}-email-error`} className={styles.error} role="alert">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={`${formId}-password`}>
          Пароль
        </label>
        <div className={styles.passwordField}>
          <input
            {...register("password")}
            className={styles.input}
            id={`${formId}-password`}
            type={isPasswordVisible ? "text" : "password"}
            placeholder="Enter your password"
            autoComplete="current-password"
            required
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? `${formId}-password-error` : undefined}
          />
          <IconButton
            className={styles.revealPassword}
            type="button"
            variant="ghost"
            aria-label="Hold to show password"
            aria-controls={`${formId}-password`}
            title="Hold to show password"
            onPointerDown={(event) => {
              if (event.button !== 0 || !event.isPrimary) return
              event.currentTarget.setPointerCapture(event.pointerId)
              setIsPasswordVisible(true)
            }}
            onPointerUp={() => setIsPasswordVisible(false)}
            onPointerCancel={() => setIsPasswordVisible(false)}
            onLostPointerCapture={() => setIsPasswordVisible(false)}
            onBlur={() => setIsPasswordVisible(false)}
            onContextMenu={(event) => event.preventDefault()}
            onKeyDown={(event) => {
              if (event.key === " " || event.key === "Enter") {
                event.preventDefault()
                if (!event.repeat) setIsPasswordVisible(true)
              }
            }}
            onKeyUp={(event) => {
              if (event.key === " " || event.key === "Enter") {
                event.preventDefault()
                setIsPasswordVisible(false)
              }
            }}
            icon={
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            }
          />
        </div>
        {errors.password && (
          <p id={`${formId}-password-error`} className={styles.error} role="alert">
            {errors.password.message}
          </p>
        )}
      </div>

      {errors.root && (
        <div className={styles.formError} role="alert">
          {errors.root.message}
        </div>
      )}
      <Button className={styles.submit} disabled={isSubmitting} type="submit" size="l">
        {isSubmitting ? "Вход..." : "Войти"}
      </Button>
    </form>
  )
}
