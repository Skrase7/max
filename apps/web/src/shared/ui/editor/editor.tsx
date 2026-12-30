"use client"

import Placeholder from "@tiptap/extension-placeholder"
import { Markdown } from "@tiptap/markdown"
import { EditorState } from "@tiptap/pm/state"
import { EditorContent, useEditor, type Editor as TiptapEditor } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import { useImperativeHandle, useState, type KeyboardEvent } from "react"
import type { EditorProps } from "./editor.types"
import { EditorToolbar } from "./editor-toolbar"
import styles from "./editor.module.scss"
import typography from "../../styles/rich-text.module.scss"

function readMarkdown(editor: TiptapEditor) {
  return editor.getText().trim() ? editor.getMarkdown() : ""
}

export function Editor({
  ref,
  defaultValue = "",
  placeholder = "",
  onChange,
  onEnter,
  onEscape,
  actions,
  showToolbar = true,
  autoFocus = false,
}: EditorProps) {
  const [openTool, setOpenTool] = useState<string | null>(null)
  const editor = useEditor({
    immediatelyRender: false,
    autofocus: autoFocus ? "end" : false,
    extensions: [
      StarterKit.configure({
        heading: false,
        blockquote: false,
        horizontalRule: false,
        italic: false,
        strike: false,
        underline: false,
        link: { openOnClick: false, defaultProtocol: "https" },
      }),
      Markdown.configure({ markedOptions: { breaks: true } }),
      Placeholder.configure({ placeholder }),
    ],
    content: defaultValue,
    contentType: "markdown",
    editorProps: {
      attributes: {
        class: typography.content!,
        role: "textbox",
        "aria-label": placeholder || "Редактор текста",
        "aria-multiline": "true",
      },
    },
    onUpdate: ({ editor }) => onChange(readMarkdown(editor)),
  })

  useImperativeHandle(
    ref,
    () => ({
      focus() {
        editor?.commands.focus()
      },
      clear() {
        if (!editor) return

        setOpenTool(null)
        editor.commands.clearContent()

        // Начинаем новую историю, чтобы Ctrl+Z не восстанавливал очищенный текст.
        const { doc, plugins } = editor.state
        editor.view.updateState(EditorState.create({ doc, plugins }))
      },
      getMarkdown() {
        return editor ? readMarkdown(editor) : ""
      },
    }),
    [editor],
  )

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!editor || event.nativeEvent.isComposing || editor.view.composing) return

    if (event.key === "Escape" && onEscape) {
      event.preventDefault()
      onEscape()
      return
    }

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault()
      if (!editor.state.selection.empty || editor.isActive("link")) setOpenTool("link")
      return
    }

    if (event.key !== "Enter" || event.shiftKey || !onEnter) return
    if (editor.isActive("codeBlock") || editor.isActive("listItem")) return

    event.preventDefault()
    event.stopPropagation()
    onEnter()
  }

  return (
    <div className={styles.editor}>
      {editor && (showToolbar || openTool) && (
        <EditorToolbar editor={editor} openTool={openTool} onOpenToolChange={setOpenTool} />
      )}
      <div className={showToolbar ? styles.row : styles.compact}>
        <EditorContent className={styles.input} editor={editor} onKeyDownCapture={handleKeyDown} />
        {actions}
      </div>
    </div>
  )
}
