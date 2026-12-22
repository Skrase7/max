import { Body, Controller, Get, NotFoundException, Patch, Req, UseGuards } from "@nestjs/common"
import { MockAuthGuard } from "./mock-auth.guard.js"
import { MOCK_SETTINGS, type MockSettings } from "./mock-settings.data.js"
import { MOCK_USERS } from "./mock-users.data.js"

interface MockRequest {
  user: { sub: string }
}

type MockUser = (typeof MOCK_USERS)[number]
type ProfileUpdate = Partial<Pick<MockUser, "displayName" | "title" | "timezone">>

@Controller("api/v1/mock/users")
@UseGuards(MockAuthGuard)
export class MockUsersController {
  private findUser(id: string) {
    const user = MOCK_USERS.find((entry) => entry.id === id)
    if (!user) {
      throw new NotFoundException({ code: "NOT_FOUND", message: "User not found", details: null })
    }
    return user
  }

  private profile({ id, email, displayName, title, timezone }: MockUser) {
    return { result: { id, email, displayName, title, avatarUrl: null, timezone } }
  }

  @Get("me")
  getProfile(@Req() req: MockRequest) {
    return this.profile(this.findUser(req.user.sub))
  }

  @Patch("me")
  updateProfile(@Req() req: MockRequest, @Body() body: ProfileUpdate) {
    const user = this.findUser(req.user.sub)
    for (const key of ["displayName", "title", "timezone"] as const) {
      if (typeof body[key] === "string") user[key] = body[key]
    }
    return this.profile(user)
  }

  @Get("me/settings")
  getSettings(@Req() req: MockRequest) {
    const settings = MOCK_SETTINGS[req.user.sub]
    if (!settings) {
      throw new NotFoundException({
        code: "NOT_FOUND",
        message: "Settings not found",
        details: null,
      })
    }
    return { result: settings }
  }

  @Patch("me/settings")
  updateSettings(@Req() req: MockRequest, @Body() body: Partial<MockSettings>) {
    const response = this.getSettings(req)
    for (const key of Object.keys(response.result)) {
      if (Object.hasOwn(body, key)) {
        Object.assign(response.result, { [key]: body[key as keyof MockSettings] })
      }
    }
    return response
  }
}
