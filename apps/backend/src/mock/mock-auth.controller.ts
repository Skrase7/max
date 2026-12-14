import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { MockAuthService } from './mock-auth.service.js';

@Controller('api/v1/mock/auth')
export class MockAuthController {
  constructor(private authService: MockAuthService) {}

  @HttpCode(HttpStatus.OK)
  @Post('login')
  login(@Body() body: { email: string; pass: string }) {
    return this.authService.login(body.email, body.pass);
  }
}