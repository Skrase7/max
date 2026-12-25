"use client"
import { useEffect } from "react"
import { socket } from "@/shared/socket"

export function SocketConnection() {
  /**
   * При монтировании компонента открываем общее соединение.
   * При размонтировании закрываем его.
   */
  useEffect(() => {
    socket.connect()

    return () => {
      socket.disconnect()
    }
  }, [])

  return null
}
