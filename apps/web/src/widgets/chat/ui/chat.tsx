"use client"

import { Button, Input } from "@repo/ui"
import { socket } from "@/shared/socket"
import { FormEvent, useEffect, useState } from "react"
import { ChatProps } from "@/widgets/chat/ui/chat.types"
import { Message } from "@repo/types"

export function Chat({ chatId }: ChatProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [messageText, setMessageText] = useState("")

  const handleSendMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedMessage = messageText.trim()

    if (!trimmedMessage) return

    socket.emit("message:send", {
      chatId,
      content: trimmedMessage,
    })

    setMessageText("")
  }

  /**
   * Слушаем новые сообщения текущего чата.
   * При смене чата или размонтировании компонента снимаем подписку.
   */
  useEffect(() => {
    const handleNewMessage = (message: Message) => {
      if (message.chatId !== chatId) return

      setMessages((prev) => [...prev, message])
    }

    socket.on("message:created", handleNewMessage)

    return () => {
      socket.off("message:created", handleNewMessage)
    }
  }, [chatId])

  /**
   * Входим в комнату при открытии чата и повторном подключении.
   * При смене чата или размонтировании покидаем комнату.
   */
  useEffect(() => {
    const handleJoinChat = () => {
      socket.emit("chat:join", chatId)
    }

    if (socket.connected) {
      handleJoinChat()
    }

    socket.on("connect", handleJoinChat)

    return () => {
      socket.off("connect", handleJoinChat)

      if (socket.connected) {
        socket.emit("chat:leave", chatId)
      }
    }
  }, [chatId])

  return (
    <div>
      <ul>
        {messages.map((message) => (
          <li key={message.id}>
            <strong>{message.authorId}</strong>
            <p>{message.content}</p>
            <span>{new Date(message.createdAt).toLocaleTimeString()}</span>
          </li>
        ))}
      </ul>
      <form onSubmit={handleSendMessage}>
        <Input
          value={messageText}
          onChange={(event) => setMessageText(event.target.value)}
          placeholder="Введите сообщение"
        />

        <Button type="submit" disabled={!messageText.trim()}>
          Отправить
        </Button>
      </form>
    </div>
  )
}
