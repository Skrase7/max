"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@repo/ui"
import { API_BASE } from "../../../shared/api"
import type { UserProfile, UserSettings } from "./user-page.types"
import styles from "./user-page.module.scss"
import { languageLabels, themeLabels, weekDayLabels } from "./user-page.constants"

export function UserPage() {
  const router = useRouter()
  const [profileData, setProfileData] = useState<UserProfile | null>(null)
  const [settingsData, setSettingsData] = useState<UserSettings | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  // Загружаем профиль и настройки текущего пользователя с сохранённым токеном доступа.
  useEffect(() => {
    const token = localStorage.getItem("accessToken")

    if (!token) {
      router.replace("/auth")
      return
    }

    const controller = new AbortController()

    const loadUser = async () => {
      try {
        const options = {
          headers: { Authorization: `Bearer ${token}` },
          signal: controller.signal,
        }
        // Профиль и настройки не зависят друг от друга, поэтому запрашиваем их параллельно.
        const [profileResponse, settingsResponse] = await Promise.all([
          fetch(`${API_BASE}/mock/users/me`, options),
          fetch(`${API_BASE}/mock/users/me/settings`, options),
        ])

        // Игнорируем результат, если загрузка уже была отменена.
        if (controller.signal.aborted) return

        // Если сервер отклонил токен, удаляем его и возвращаем пользователя на страницу входа.
        if (profileResponse.status === 401 || settingsResponse.status === 401) {
          localStorage.removeItem("accessToken")
          router.replace("/auth")
          return
        }

        if (profileResponse.ok) {
          const data: { result: UserProfile } = await profileResponse.json()
          if (!controller.signal.aborted) setProfileData(data.result)
        }

        if (settingsResponse.ok) {
          const data: { result: UserSettings } = await settingsResponse.json()
          if (!controller.signal.aborted) setSettingsData(data.result)
        }

        if (!controller.signal.aborted && (!profileResponse.ok || !settingsResponse.ok)) {
          setError("Часть данных аккаунта не удалось загрузить. Попробуйте позже.")
        }
      } catch {
        if (!controller.signal.aborted) {
          setError("Не удалось загрузить данные аккаунта. Проверьте соединение и попробуйте позже.")
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    void loadUser()

    // Отменяем незавершённые запросы при уходе со страницы или повторном запуске эффекта.
    return () => controller.abort()
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("accessToken")
    setProfileData(null)
    setSettingsData(null)
    setError(null)
    router.replace("/auth")
  }

  const profileItems = profileData
    ? [
        ["Имя", profileData.displayName],
        ["Электронная почта", profileData.email],
        ["Должность", profileData.title || "Не указана"],
        ["Часовой пояс", profileData.timezone],
        ["Идентификатор", profileData.id],
        ["Ссылка на аватар", profileData.avatarUrl || "Не указан"],
      ]
    : []

  const settingsItems = settingsData
    ? [
        ["Тема", themeLabels[settingsData.theme] ?? settingsData.theme],
        ["Язык", languageLabels[settingsData.language] ?? settingsData.language],
        ["Формат времени", settingsData.timeFormat === "12h" ? "12 часов" : "24 часа"],
        [
          "Уведомления о назначении задач",
          settingsData.notifyTaskAssigned ? "Включены" : "Выключены",
        ],
        ["Напоминания о сроках", settingsData.notifyTaskDueSoon ? "Включены" : "Выключены"],
        [
          "Уведомления о блокировке задач",
          settingsData.notifyTaskBlocked ? "Включены" : "Выключены",
        ],
        [
          "Не беспокоить до",
          settingsData.dndUntil && !Number.isNaN(Date.parse(settingsData.dndUntil))
            ? new Date(settingsData.dndUntil).toLocaleString("ru-RU")
            : "Не задано",
        ],
        ["Учитывать рабочее время", settingsData.workHoursEnabled ? "Да" : "Нет"],
        [
          "Рабочие дни",
          settingsData.workDays.map((day) => weekDayLabels[day] ?? "—").join(", ") || "Не заданы",
        ],
        ["Начало рабочего дня", settingsData.workHoursStart],
        ["Конец рабочего дня", settingsData.workHoursEnd],
      ]
    : []

  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <header className={styles.header}>
          <div>
            <p className={styles.brand}>MAX</p>
            <h1 className={styles.title}>
              {profileData ? `Здравствуйте, ${profileData.displayName}!` : "Ваш аккаунт"}
            </h1>
          </div>
          <Button type="button" variant="secondary" onClick={handleLogout}>
            Выйти
          </Button>
        </header>

        {loading && (
          <p className={styles.message} role="status">
            Загрузка данных аккаунта...
          </p>
        )}

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

        {profileData && (
          <section className={styles.section} aria-labelledby="profile-title">
            <h2 id="profile-title" className={styles.sectionTitle}>
              Профиль
            </h2>
            <dl className={styles.details}>
              {profileItems.map(([label, value]) => (
                <div key={label} className={styles.detail}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {settingsData && (
          <section className={styles.section} aria-labelledby="settings-title">
            <h2 id="settings-title" className={styles.sectionTitle}>
              Настройки
            </h2>
            <dl className={styles.details}>
              {settingsItems.map(([label, value]) => (
                <div key={label} className={styles.detail}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {!loading && !profileData && !settingsData && !error && (
          <p className={styles.message}>Данные аккаунта отсутствуют.</p>
        )}
      </div>
    </main>
  )
}
