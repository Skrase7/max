"use client"

import { useRef, useState } from "react"
import { EditIcon, IconButton } from "@repo/ui"
import { EditMessage, SendMessage } from "@/features/message-editor"
import { MessageContent } from "@/entities/message"
import styles from "./editor-playground.module.scss"

const initialMessages = [
  {
    id: 1,
    author: "Мария",
    time: "10:14",
    content: "Баг воспроизводится после перезагрузки. Проверьте `useEffect`.",
    edited: false,
  },
  {
    id: 2,
    author: "Вы",
    time: "10:16",
    content:
      "**План релиза**\n\n- Проверить авторизацию\n- Обновить [документацию](https://react.dev)",
    edited: false,
  },
]

export function EditorPlayground() {
  const [messages, setMessages] = useState(initialMessages)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [draft, setDraft] = useState("")
  const listRef = useRef<HTMLDivElement>(null)

  function sendMessage(content: string) {
    const time = new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })
    setMessages((items) => [
      ...items,
      { id: items.length + 1, author: "Вы", time, content, edited: false },
    ])
    requestAnimationFrame(() => listRef.current?.scrollTo({ top: listRef.current.scrollHeight }))
  }

  function saveMessage(content: string) {
    setMessages((items) =>
      items.map((item) => (item.id === editingId ? { ...item, content, edited: true } : item)),
    )
    setEditingId(null)
  }

  return (
    <main className={styles.page} data-theme="dark" lang="ru">
      <section className={styles.chat}>
        <header>
          <h1># разработка</h1>
          <span>Локальный чат</span>
        </header>
        <div ref={listRef} className={styles.list} role="log" aria-label="Сообщения">
          {messages.map((message) => (
            <article key={message.id}>
              <div className={styles.avatar} aria-hidden>
                {message.author[0]}
              </div>
              <div className={styles.body}>
                <div className={styles.meta}>
                  <strong>{message.author}</strong>
                  <time>{message.time}</time>
                  {message.edited && <span>изменено</span>}
                  {message.author === "Вы" && editingId === null && (
                    <IconButton
                      variant="ghost"
                      size="s"
                      aria-label="Редактировать сообщение"
                      title="Редактировать сообщение"
                      onClick={() => setEditingId(message.id)}
                      icon={EditIcon}
                    />
                  )}
                </div>
                {editingId === message.id ? (
                  <EditMessage
                    initialValue={message.content}
                    onCancel={() => setEditingId(null)}
                    onSave={saveMessage}
                  />
                ) : (
                  <MessageContent content={message.content} />
                )}
              </div>
            </article>
          ))}
        </div>
        <SendMessage onChange={setDraft} onSubmit={sendMessage} />
        <footer>
          <details>
            <summary>Markdown черновика</summary>
            <pre>{draft || "Черновик пуст"}</pre>
          </details>
          <span>Enter — отправить · Shift + Enter — новая строка</span>
        </footer>
      </section>
    </main>
  )
}
