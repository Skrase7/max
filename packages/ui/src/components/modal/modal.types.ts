import type { ReactElement, ReactNode } from "react"

export interface ModalProps {
  trigger: ReactElement
  title: string
  description?: string
  children: ReactNode
}
