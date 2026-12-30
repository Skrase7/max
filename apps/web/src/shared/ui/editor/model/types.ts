import type { Editor } from "@tiptap/react"
import type { ComponentType, ReactElement } from "react"
import type { EditorLinkPopoverProps } from "../editor-link-popover.types"

export interface EditorRef {
  focus: () => void
  clear: () => void
  getMarkdown: () => string
}

export interface EditorTool {
  name: string
  label: string
  icon: ReactElement
  run?: (editor: Editor) => void
  isDisabled?: (editor: Editor) => boolean
  popover?: ComponentType<EditorLinkPopoverProps>
}
