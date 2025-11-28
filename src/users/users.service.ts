import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { hashpassword } from 'src/utils/password';
import { SignUpDto } from './dto/sign-up.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private userrepo: Repository<User>) {}

  async listAllUsers() {
    const users = await this.userrepo.find();
    if (!users.length) throw new NotFoundException('users not found');
    return users;
  }

  async SignUp(signupdto: SignUpDto) {
    const { password, email, ...rest } = signupdto;
    const userexists = await this.userrepo.findOne({ where: { email } });
    if (userexists) throw new ConflictException('User Already exists');

    const hashPassword = await hashpassword(password);
    const newUser = await this.userrepo.save({
      ...rest,
      email,
      password: hashPassword,
    });

    return newUser;
  }

  async updateUser(userid: string, updatuser: SignUpDto) {
    const user = await this.userrepo.findOne({ where: { id: userid } });
    if (!user) throw new NotFoundException('User not found');

    Object.assign(user, updatuser);
    await this.userrepo.save(user);
  }
}
