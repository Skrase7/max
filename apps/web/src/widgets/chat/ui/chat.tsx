"use client"

import { Button } from "@repo/ui"
import { socket } from "@/shared/socket"
import { useEffect, useState } from "react"

export function Chat() {
  const [messages, setMessages] = useState<string[]>([])

  /**
   * Слушаем новые сообщения, пока открыт чат.
   * При закрытии чата снимаем только его подписку.
   */
  useEffect(() => {
    const handleNewMessage = (message: string) => {
      setMessages((prev) => [...prev, message])
    }

    socket.on("message:created", handleNewMessage)

    return () => {
      socket.off("message:created", handleNewMessage)
    }
  }, [])

  const handleSendMessage = () => {
    socket.emit("message:send", "Привет")
  }

  return (
    <div>
      <ul>
        {messages.map((message, index) => (
          <li key={index}>{message}</li>
        ))}
      </ul>

      <Button onClick={handleSendMessage}>Отправить сообщение</Button>
    </div>
  )
}
