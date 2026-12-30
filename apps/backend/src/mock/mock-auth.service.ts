import { Injectable, HttpException, HttpStatus } from "@nestjs/common"
import { JwtService } from "@nestjs/jwt"

import { MOCK_USERS } from "./mock-users.data.js"

@Injectable()
export class MockAuthService {
  constructor(private jwtService: JwtService) {}

  async verifyAccessToken(token: unknown) {
    if (typeof token !== "string" || !token) return null

    try {
      const payload = await this.jwtService.verifyAsync<{
        sub: string
        email: string
        exp: number
      }>(token, {
        algorithms: ["HS256"],
      })

      return payload
    } catch {
      return null
    }
  }

  async login(email: string, pass: string) {
    const user = MOCK_USERS.find((u) => u.email === email && u.password === pass)

    if (!user) {
      throw new HttpException(
        {
          code: "UNAUTHORIZED",
          message: "Invalid email or password",
          details: null,
        },
        HttpStatus.UNAUTHORIZED,
      )
    }

    const payload = { sub: user.id, email: user.email }
    const accessToken = await this.jwtService.signAsync(payload)

    return {
      result: {
        accessToken,
      },
    }
  }
}
