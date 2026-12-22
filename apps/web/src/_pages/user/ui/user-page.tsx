"use client"

import { Button } from "@repo/ui"

import { useUserAccount } from "../model/use-user-account"
import styles from "./user-page.module.scss"
import { languageLabels, themeLabels, weekDayLabels } from "./user-page.constants"

export function UserPage() {
  const { profileData, settingsData, error, loading, handleLogout } = useUserAccount()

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
