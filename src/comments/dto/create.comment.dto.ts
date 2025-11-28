import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { Posts } from 'src/post/entities/post.entity';
import { User } from 'src/users/entities/user.entity';

export class CreateCommentDto {
  
  @IsString()
  @IsNotEmpty()
  text: string;

  @IsOptional()
  user: User;

  @IsOptional()
  post: Posts;
}
