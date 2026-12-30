import { Logger } from "@nestjs/common"
import {
  WebSocketGateway,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  WebSocketServer,
  OnGatewayInit,
} from "@nestjs/websockets"
import type {
  ChatJoinResult,
  ClientToServerEvents,
  Message,
  SendMessagePayload,
  ServerToClientEvents,
} from "@repo/types"
import type { Socket, Server } from "socket.io"
import { randomUUID } from "node:crypto"
import { MockAuthService } from "../mock/mock-auth.service.ts"
import type { ChatServer, ChatSocket } from "./chat.types.ts"

@WebSocketGateway({
  cors: {
    origin: "http://localhost:3000",
  },
})
export class ChatGateway
  implements
    OnGatewayInit<ChatServer>,
    OnGatewayConnection<ChatSocket>,
    OnGatewayDisconnect<ChatSocket>
{
  @WebSocketServer()
  private server: ChatServer

  private readonly logger = new Logger(ChatGateway.name)

  private readonly authService: MockAuthService

  constructor(authService: MockAuthService) {
    this.authService = authService
  }
  /**
   * Проверяем JWT-токен перед подключением клиента к чату
   * Сохраняем идентификатор авторизованного пользователя
   */
  afterInit(server: ChatServer) {
    server.use(async (client, next) => {
      const token = client.handshake.auth?.token

      const payload = await this.authService.verifyAccessToken(token)

      if (!payload || !payload.sub || !payload.exp) {
        return next(new Error("UNAUTHORIZED"))
      }

      client.data.userId = payload.sub

      next()
    })
  }

  handleConnection(client: ChatSocket) {
    this.logger.log(`Клиент подключился: ${client.id}`)
  }

  handleDisconnect(client: ChatSocket) {
    this.logger.log(`Клиент отключился: ${client.id}`)
  }

  @SubscribeMessage("chat:join")
  async handleJoinChat(
    @MessageBody() chatId: string,
    @ConnectedSocket() client: ChatSocket,
  ): Promise<ChatJoinResult> {
    await client.join(`chat:${chatId}`)

    this.logger.log(`Клиент ${client.id} вошёл в чат ${chatId}`)

    return {
      userId: client.data.userId,
    }
  }

  @SubscribeMessage("chat:leave")
  async handleLeaveChat(@MessageBody() chatId: string, @ConnectedSocket() client: ChatSocket) {
    await client.leave(`chat:${chatId}`)

    this.logger.log(`Клиент ${client.id} покинул чат ${chatId}`)
  }

  @SubscribeMessage("message:send")
  handleMessage(@MessageBody() payload: SendMessagePayload, @ConnectedSocket() client: ChatSocket) {
    const message: Message = {
      id: randomUUID(),
      chatId: payload.chatId,
      content: payload.content,
      authorId: client.data.userId,
      createdAt: new Date().toISOString(),
    }

    this.server.to(`chat:${payload.chatId}`).emit("message:created", message)
  }
}
