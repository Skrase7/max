import { Module } from "@nestjs/common"
import { createObserveModule } from "@nestjs/observe"
import { AppController } from "./app.controller.js"
import { AppService } from "./app.service.js"
import { TaskModule } from "./task/task.module.js"
import { PrismaModule } from "./prisma/prisma.module.ts"
import { MockModule } from "./mock/mock.module.js"
import { UsersModule } from "./users/users.module.js"
import { ChatModule } from "./chat/chat.module.js"

export const { ObserveModule, ObserveInstrument } = createObserveModule()

@Module({
  imports: [
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? "YOUR_APP_KEY",
      appSecret: process.env.OBSERVE_APP_SECRET ?? "YOUR_APP_SECRET",
      serviceId: "backend",
    }),
    TaskModule,
    PrismaModule,
    UsersModule,
    MockModule,
    ChatModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
