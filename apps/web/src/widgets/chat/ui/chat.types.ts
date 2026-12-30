import type { Message } from "@repo/types"

export interface ChatProps {
  chatId: string
}

export interface ChatMessage extends Message {
  isOwn: boolean
}
