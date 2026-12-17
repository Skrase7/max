import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

import { fetchUserAccount } from "../api/user-account"
import type { UserProfile, UserSettings } from "./user-page.types"

export function useUserAccount() {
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
        const [profileResponse, settingsResponse] = await fetchUserAccount(token, controller.signal)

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

  return { profileData, settingsData, error, loading, handleLogout }
}
