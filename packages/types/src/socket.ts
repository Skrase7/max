import type { Message, SendMessagePayload } from "./message"

export interface ChatJoinResult {
  userId: string
}

export interface ClientToServerEvents {
  "chat:join": (chatId: string, onJoined: (result: ChatJoinResult) => void) => void
  "chat:leave": (chatId: string) => void
  "message:send": (payload: SendMessagePayload) => void
}

export interface ServerToClientEvents {
  "message:created": (message: Message) => void
}
