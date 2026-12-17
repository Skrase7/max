"use client"

import { useLoginForm } from "../../model/login-form/use-login-form"
import styles from "./login-form.module.scss"
import { Button, Input } from "@repo/ui"

export const LoginForm = () => {
  const { formId, register, onSubmit, errors, isSubmitting } = useLoginForm()

  return (
    <form
      className={styles.form}
      noValidate
      onSubmit={onSubmit}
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
