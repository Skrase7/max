import type { Dialog } from "@base-ui/react/dialog"
import type { ReactElement, ReactNode } from "react"

export interface ModalProps extends Pick<Dialog.Root.Props, "open" | "onOpenChange"> {
  trigger: ReactElement
  title: string
  description?: string
  children: ReactNode
  className?: string
  backdropClassName?: string
}
