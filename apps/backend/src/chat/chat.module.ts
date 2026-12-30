import { Module } from "@nestjs/common"
import { ChatGateway } from "./chat.gateway.ts"
import { MockModule } from "../mock/mock.module.ts"

@Module({
  imports: [MockModule],
  controllers: [],
  providers: [ChatGateway],
  exports: [],
})
export class ChatModule {}
