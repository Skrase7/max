import type { Message, SendMessagePayload } from "./message"

export interface ClientToServerEvents {
  "chat:join": (chatId: string) => void
  "chat:leave": (chatId: string) => void
  "message:send": (payload: SendMessagePayload) => void
}

export interface ServerToClientEvents {
  "message:created": (message: Message) => void
}
