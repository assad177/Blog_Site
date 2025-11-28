import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';

import { AuthService } from './auth.service';
import { LocalGuard } from './guards/local.auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private authservice: AuthService) {}

  @UseGuards(LocalGuard)
  @Post('/login')
  signIn(@Req() req) {
    return this.authservice.signIn(req.user);
  }
}
