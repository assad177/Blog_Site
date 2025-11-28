import { IsString, IsEmail ,IsOptional } from 'class-validator';
import { Role } from 'src/auth/enums/role.enum';
import { User } from '../entities/user.entity';

export class SignUpDto {

  @IsString()
  username: string;

  @IsEmail()
  email: string;

  @IsString()
  password: string;

  @IsString()
  role: Role;

 @IsOptional()
  user:User
}
