import type { ReactNode, Ref } from "react"
import type { EditorRef } from "./model/types"

export interface EditorProps {
  ref?: Ref<EditorRef>
  defaultValue?: string
  placeholder?: string
  onChange: (markdown: string) => void
  /** Перехватывает Enter без Shift вне списков и блоков кода. */
  onEnter?: () => void
  onEscape?: () => void
  actions?: ReactNode
  showToolbar?: boolean
  autoFocus?: boolean
}
