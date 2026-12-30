import type { Editor } from "@tiptap/react"
import type { ReactElement } from "react"

export interface EditorLinkPopoverProps {
  editor: Editor
  trigger: ReactElement
  open: boolean
  onOpenChange: (open: boolean) => void
}
