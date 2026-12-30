export interface SendMessagePayload {
  chatId: string
  content: string
}

export interface Message {
  id: string
  chatId: string
  content: string
  authorId: string
  createdAt: string
}
