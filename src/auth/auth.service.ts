import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';

import { comparePassword } from 'src/utils/password';
import { User } from 'src/users/entities/user.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private userrepo: Repository<User>,
    private jwtSerive: JwtService,
  ) {}

  async validateUser(username: string, password: string) {
    const user = await this.userrepo
      .createQueryBuilder('user')
      .addSelect('user.password')
      .where('user.username=:username', { username })
      .getOne();

    if (!user) throw new NotFoundException('user not found');
    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) throw new Error('invalid credentials');
    return user;
  }

  async signIn(user: any) {
    const payload = {
      id: user.id,
      username: user.username,
      role: user.role,
    };

    const token = await this.jwtSerive.signAsync(payload);
    return {
      accesstoken: token,
      message: 'User Login Successfully With Valid credentials',
    };
  }
}
