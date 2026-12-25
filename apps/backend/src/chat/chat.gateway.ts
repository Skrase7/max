import { Logger } from "@nestjs/common"
import { WebSocketGateway, OnGatewayConnection, OnGatewayDisconnect } from "@nestjs/websockets"
import type { Socket } from "socket.io"

@WebSocketGateway({
  cors: {
    origin: "http://localhost:3000",
  },
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  private readonly logger = new Logger(ChatGateway.name)

  handleConnection(client: Socket) {
    this.logger.log(`Клиент подключился: ${client.id}`)
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Клиент отключился: ${client.id}`)
  }
}
