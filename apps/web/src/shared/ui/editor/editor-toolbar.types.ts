import type { Editor } from "@tiptap/react"

export interface EditorToolbarProps {
  editor: Editor
  openTool: string | null
  onOpenToolChange: (name: string | null) => void
}
