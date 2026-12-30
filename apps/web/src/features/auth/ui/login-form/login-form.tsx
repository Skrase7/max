"use client"

import { useLoginForm } from "../../model/login-form/use-login-form"
import styles from "./login-form.module.scss"
import { Button, Input } from "@repo/ui"

const testAccounts = [
  { email: "user1@example.com", password: "user1" },
  { email: "user2@example.com", password: "user2" },
]

export const LoginForm = () => {
  const { formId, register, reset, onSubmit, errors, isSubmitting } = useLoginForm()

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

      {process.env.NODE_ENV === "development" && (
        <section className={styles.testAccounts}>
          <h3>Тестовые аккаунты</h3>
          {testAccounts.map((account) => (
            <div className={styles.account} key={account.email}>
              <div>
                <p>{account.email}</p>
                <p className={styles.description}>
                  Пароль <code>{account.password}</code>
                </p>
              </div>
              <Button
                type="button"
                variant="secondary"
                size="s"
                aria-label={`Заполнить данные ${account.email}`}
                disabled={isSubmitting}
                onClick={() => reset(account)}
              >
                Заполнить
              </Button>
            </div>
          ))}
        </section>
      )}
    </form>
  )
}
