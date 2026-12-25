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
import type { Socket, Server } from "socket.io"

@WebSocketGateway({
  cors: {
    origin: "http://localhost:3000",
  },
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  private server: Server

  private readonly logger = new Logger(ChatGateway.name)

  handleConnection(client: Socket) {
    this.logger.log(`Клиент подключился: ${client.id}`)
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Клиент отключился: ${client.id}`)
  }

  @SubscribeMessage("message:send")
  handleMessage(@MessageBody() message: string, @ConnectedSocket() client: Socket) {
    this.logger.log(`Клиент ${client.id} отправил сообщение: ${message}`)

    this.server.emit("message:created", message)
  }
}
