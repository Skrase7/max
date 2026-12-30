"use client"

import { useEffect, useRef, useState } from "react"
import type { FormEvent } from "react"
import Link from "next/link"
import { DirectMessageIcon, IconButton, Input, SendIcon } from "@repo/ui"
import type { Message } from "@repo/types"
import { socket } from "@/shared/socket"
import type { ChatProps } from "./chat.types"
import styles from "./chat.module.scss"

const timeFormat = new Intl.DateTimeFormat("ru-RU", { hour: "2-digit", minute: "2-digit" })

export function Chat({ chatId }: ChatProps) {
  const [currentUserId, setCurrentUserId] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [messageText, setMessageText] = useState("")
  const [isJoined, setIsJoined] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleSendMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedMessage = messageText.trim()

    if (!trimmedMessage || !isJoined || !socket.connected) return

    socket.emit("message:send", {
      chatId,
      content: trimmedMessage,
    })

    setMessageText("")

    inputRef.current?.focus({ preventScroll: true })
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
      socket.emit("chat:join", chatId, ({ userId }) => {
        setCurrentUserId(userId)

        setIsJoined(true)
      })
    }

    const handleDisconnect = () => setIsJoined(false)

    if (socket.connected) {
      handleJoinChat()
    }

    socket.on("connect", handleJoinChat)
    socket.on("disconnect", handleDisconnect)

    return () => {
      socket.off("connect", handleJoinChat)
      socket.off("disconnect", handleDisconnect)

      if (socket.connected) {
        socket.emit("chat:leave", chatId)
      }
    }
  }, [chatId])

  return (
    <div className={styles.chat}>
      <div className={styles.messages} role="log" aria-label="Сообщения" tabIndex={0}>
        {messages.length === 0 && (
          <div className={styles.empty}>
            {DirectMessageIcon}
            <p>Сообщений пока нет</p>
          </div>
        )}

        {messages.map((message) => {
          const isOwn = message.authorId === currentUserId

          return (
            <article key={message.id} className={styles.message} data-own={isOwn}>
              <div className={styles.meta}>
                <strong>{isOwn ? "Вы" : `Участник ${message.authorId.slice(0, 4)}`}</strong>

                <time dateTime={message.createdAt}>
                  {timeFormat.format(new Date(message.createdAt))}
                </time>
              </div>

              <p>{message.content}</p>
            </article>
          )
        })}
      </div>
      <form className={styles.composer} onSubmit={handleSendMessage}>
        {!isJoined && (
          <p role="status" className={styles.status}>
            Нет подключения к чату. <Link href="/auth">Войти</Link>
          </p>
        )}
        <Input
          ref={inputRef}
          aria-label="Сообщение"
          value={messageText}
          onChange={(event) => setMessageText(event.target.value)}
          placeholder="Напишите сообщение"
          endAdornment={
            <IconButton
              type="submit"
              icon={SendIcon}
              aria-label="Отправить сообщение"
              disabled={!isJoined || !messageText.trim()}
            />
          }
        />
      </form>
    </div>
  )
}
