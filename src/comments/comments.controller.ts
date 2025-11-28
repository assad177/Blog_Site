import {
  Body,
  Controller,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from '@nestjs/common';

import { CommentsService } from './comments.service';
import { JwtAuthGuard } from 'src/auth/guards/jwt.auth.guard';
import { GetName } from 'src/auth/decorators/get-name.decorator';
import { CreateCommentDto } from './dto/create.comment.dto';
import { Posts } from 'src/post/entities/post.entity';

@Controller('comments')
export class CommentsController {
  constructor(private commentService: CommentsService) {}

  @UseGuards(JwtAuthGuard)
  @Post(':postid/add-comment')
  createComment(
    @GetName() user,
    @Param('postid') postid: string,
    @Body()
    commentdto: CreateCommentDto,
  ) {
    return this.commentService.createComment(
      commentdto,
      { id: postid } as Posts,
      user,
    );
  }
}
