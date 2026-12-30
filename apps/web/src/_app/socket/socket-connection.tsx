"use client"
import { useEffect } from "react"
import { socket } from "@/shared/socket"

export function SocketConnection() {
  /**
   * Получаем токен авторизации и передаём его при подключении.
   * При размонтировании закрываем соединение.
   */
  useEffect(() => {
    const token = localStorage.getItem("accessToken")

    if (!token) return

    socket.auth = { token }

    socket.connect()

    return () => {
      socket.disconnect()
    }
  }, [])

  return null
}
