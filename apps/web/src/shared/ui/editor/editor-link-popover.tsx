import { Button, Input, Popover } from "@repo/ui"
import { useState, type SubmitEvent } from "react"
import type { EditorLinkPopoverProps } from "./editor-link-popover.types"
import { addLink, removeLink, updateLink } from "./lib/editor-link"
import { validateUrl } from "./lib/validate-url"
import styles from "./editor.module.scss"

export function EditorLinkPopover({ editor, trigger, open, onOpenChange }: EditorLinkPopoverProps) {
  const [error, setError] = useState("")
  const isEditing = editor.isActive("link")

  function handleOpenChange(nextOpen: boolean) {
    setError("")
    onOpenChange(nextOpen)
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    event.stopPropagation()

    const form = new FormData(event.currentTarget)
    const href = validateUrl(String(form.get("href") ?? ""))
    if (!href) {
      setError("Введите корректный адрес, например https://example.com")
      return
    }

    const apply = isEditing ? updateLink : addLink
    if (!apply(editor, href)) {
      setError("Не удалось применить ссылку к выделенному тексту")
      return
    }

    handleOpenChange(false)
  }

  function handleRemove() {
    removeLink(editor)
    handleOpenChange(false)
  }

  return (
    <Popover
      trigger={trigger}
      side="top"
      title={isEditing ? "Изменить ссылку" : "Добавить ссылку"}
      open={open}
      onOpenChange={handleOpenChange}
    >
      <form className={styles.linkForm} onSubmit={handleSubmit}>
        <Input
          name="href"
          aria-label="Адрес ссылки"
          inputMode="url"
          placeholder="https://example.com"
          defaultValue={isEditing ? editor.getAttributes("link").href : ""}
          error={error}
          onChange={() => setError("")}
        />
        <div className={styles.linkActions}>
          {isEditing ? (
            <Button size="s" variant="ghost" onClick={handleRemove}>
              Удалить
            </Button>
          ) : (
            <Button size="s" variant="ghost" onClick={() => handleOpenChange(false)}>
              Отмена
            </Button>
          )}
          <Button size="s" type="submit">
            {isEditing ? "Сохранить" : "Вставить"}
          </Button>
        </div>
      </form>
    </Popover>
  )
}
