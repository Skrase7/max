"use client"

import { type SubmitHandler, useForm } from "react-hook-form"
import { useId } from "react"

import { schema, type FormFields } from "./login-form.types"
import { Button } from "@repo/ui"
import { zodResolver } from "@hookform/resolvers/zod"
import styles from "./login-form.module.scss"

export const LoginForm = () => {
  const formId = useId()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({ resolver: zodResolver(schema) })

  const onSubmit: SubmitHandler<FormFields> = async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      console.log(data)
      throw new Error("server offline")
    } catch {
      setError("root", {
        type: "server",
        message: "Unable to sign in. Please try again.",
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
          Email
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
          Password
        </label>
        <input
          {...register("password")}
          className={styles.input}
          id={`${formId}-password`}
          type="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          required
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? `${formId}-password-error` : undefined}
        />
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
        {isSubmitting ? "Signing in..." : "Sign in"}
      </Button>
    </form>
  )
}
