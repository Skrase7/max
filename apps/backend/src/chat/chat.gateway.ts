import { Logger } from "@nestjs/common"
import {
  WebSocketGateway,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  WebSocketServer,
} from "@nestjs/websockets"
import type {
  ClientToServerEvents,
  Message,
  SendMessagePayload,
  ServerToClientEvents,
} from "@repo/types"
import type { Socket, Server } from "socket.io"
import { randomUUID } from "node:crypto"

@WebSocketGateway({
  cors: {
    origin: "http://localhost:3000",
  },
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  private server: Server<ClientToServerEvents, ServerToClientEvents>

  private readonly logger = new Logger(ChatGateway.name)

  handleConnection(client: Socket) {
    this.logger.log(`Клиент подключился: ${client.id}`)
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Клиент отключился: ${client.id}`)
  }

  @SubscribeMessage("chat:join")
  async handleJoinChat(@MessageBody() chatId: string, @ConnectedSocket() client: Socket) {
    await client.join(`chat:${chatId}`)

    this.logger.log(`Клиент ${client.id} вошёл в чат ${chatId}`)
  }

  @SubscribeMessage("chat:leave")
  async handleLeaveChat(@MessageBody() chatId: string, @ConnectedSocket() client: Socket) {
    await client.leave(`chat:${chatId}`)

    this.logger.log(`Клиент ${client.id} покинул чат ${chatId}`)
  }

  @SubscribeMessage("message:send")
  handleMessage(@MessageBody() payload: SendMessagePayload, @ConnectedSocket() client: Socket) {
    const message: Message = {
      id: randomUUID(),
      chatId: payload.chatId,
      content: payload.content,
      authorId: client.id,
      createdAt: new Date().toISOString(),
    }

    this.server.to(`chat:${payload.chatId}`).emit("message:created", message)
  }
}
