import { Controller, Get, Post, Body } from '@nestjs/common';
import { SignUpDto } from './dto/sign-up.dto';
import { UsersService } from './users.service';
import { plainToInstance } from 'class-transformer';
import { User } from './entities/user.entity';

@Controller('users')
export class UsersController {
  constructor(private userservice: UsersService) {}

  @Get()
  listusers() {
    // const users = this.userservice.listAllUsers();
    return this.userservice.listAllUsers();
  }

  @Post('signup')
  signUp(@Body() sigupdto: SignUpDto) {
    return this.userservice.SignUp(sigupdto);
  }
}
