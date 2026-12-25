import { Module } from "@nestjs/common"
import { ChatGateway } from "./chat.gateway.ts"

@Module({
  imports: [],
  controllers: [],
  providers: [ChatGateway],
  exports: [],
})
export class ChatModule {}
