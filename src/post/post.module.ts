import { Module } from '@nestjs/common';
import { PostController } from './post.controller';
import { PostService } from './post.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Posts } from './entities/post.entity';
import { User } from 'src/users/entities/user.entity';
@Module({
  imports:[TypeOrmModule.forFeature([Posts,User])],
  controllers: [PostController],
  providers: [PostService]
})
export class PostModule {}
