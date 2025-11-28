import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CreateCommentDto } from './dto/create.comment.dto';
import { Posts } from 'src/post/entities/post.entity';
import { User } from 'src/users/entities/user.entity';
import { Comment } from './entities/comment.entity';


@Injectable()
export class CommentsService {
  constructor(
    @InjectRepository(Comment) private commentrepo: Repository<Comment>,
    @InjectRepository(Posts) private postrepo: Repository<Posts>,
    @InjectRepository(User) private userrepo: Repository<User>,
  ) {}

  async createComment(
    createCommentDto: CreateCommentDto,
    postid: Posts,
    user: any,
  ) {
    return this.commentrepo.save({
      ...createCommentDto,
      post: postid,
      user: user.id,
    });
  }
}

