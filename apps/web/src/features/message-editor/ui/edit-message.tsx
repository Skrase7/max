"use client"

import { useRef, useState } from "react"
import { Button } from "@repo/ui"
import { Editor, type EditorRef } from "@/shared/ui/editor"
import type { EditMessageProps } from "./edit-message.types"
import styles from "./message-editor.module.scss"

export function EditMessage({ initialValue, onSave, onCancel }: EditMessageProps) {
  const editorRef = useRef<EditorRef>(null)
  const [isEmpty, setIsEmpty] = useState(!initialValue.trim())

  function handleSave() {
    const content = editorRef.current?.getMarkdown()
    if (!content) return

    onSave(content)
  }

  const actions = (
    <div className={styles.actions}>
      <Button className={styles.save} disabled={isEmpty} onClick={handleSave}>
        Сохранить
      </Button>
      <Button className={styles.cancel} variant="ghost" onClick={onCancel}>
        Отмена
      </Button>
    </div>
  )

  return (
    <Editor
      ref={editorRef}
      defaultValue={initialValue}
      autoFocus
      placeholder="Изменить сообщение"
      onChange={(markdown) => setIsEmpty(!markdown.trim())}
      showToolbar={false}
      onEnter={handleSave}
      onEscape={onCancel}
      actions={actions}
    />
  )
}
