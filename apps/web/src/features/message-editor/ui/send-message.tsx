"use client"

import { useRef, useState } from "react"
import { IconButton, SendIcon } from "@repo/ui"
import { Editor, type EditorRef } from "@/shared/ui/editor"
import type { SendMessageProps } from "./send-message.types"
import styles from "./message-editor.module.scss"

export function SendMessage({ onSubmit, onChange }: SendMessageProps) {
  const editorRef = useRef<EditorRef>(null)
  const [isEmpty, setIsEmpty] = useState(true)

  function handleChange(markdown: string) {
    setIsEmpty(!markdown.trim())
    onChange?.(markdown)
  }

  function handleSubmit() {
    const editor = editorRef.current
    if (!editor) return

    const content = editor.getMarkdown()
    if (!content) return

    onSubmit(content)
    editor.clear()
    editor.focus()
  }

  const sendButton = (
    <IconButton
      className={styles.send}
      size="s"
      aria-label="Отправить"
      title="Отправить"
      disabled={isEmpty}
      onClick={handleSubmit}
      icon={SendIcon}
    />
  )

  return (
    <Editor
      ref={editorRef}
      placeholder="Написать сообщение…"
      onChange={handleChange}
      onEnter={handleSubmit}
      actions={sendButton}
    />
  )
}
