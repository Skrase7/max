import { Module } from "@nestjs/common"
import { JwtModule } from "@nestjs/jwt"
import { randomBytes } from "node:crypto"
import { MockAuthService } from "./mock-auth.service.js"
import { MockAuthController } from "./mock-auth.controller.js"
import { MockAuthGuard } from "./mock-auth.guard.js"
import { MockUsersController } from "./mock-users.controller.js"

@Module({
  imports: [
    JwtModule.register({
      secret: randomBytes(32),
      signOptions: { expiresIn: "7d" },
    }),
  ],
  providers: [MockAuthService, MockAuthGuard],
  controllers: [MockAuthController, MockUsersController],
  exports: [MockAuthService],
})
export class MockModule {}
