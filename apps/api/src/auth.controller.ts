import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginRequest } from '@stm/data';

@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  @Post('login')
  async login(@Body() body: LoginRequest) {
    const user = await this.auth.validate(body.email, body.password);
    const token = this.auth.sign(user);
    return { token };
  }
}
