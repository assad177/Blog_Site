import {
  Controller,
  Delete,
  Param,
  Post,
  Put,
  Body,
  UseGuards,
} from '@nestjs/common';

import { PostService } from './post.service';
import { CreatePostDto } from './dto/create.post.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt.auth.guard';
import { UpdatePostDto } from './dto/update.post.dto';
import { GetName } from 'src/auth/decorators/get-name.decorator';

@Controller('posts')
export class PostController {
  constructor(private postService: PostService) {}

  @UseGuards(JwtAuthGuard)
  @Post('/create-post')
  createPost(@GetName() user, @Body() postdto: CreatePostDto) {
    return this.postService.createPost(user.id, postdto);
  }

  @UseGuards(JwtAuthGuard)
  @Put(':id')
  updatepost(
    @GetName() user,
    @Param('id') id: string,
    updatedto: UpdatePostDto,
  ) {
    return this.postService.updatePost(user.id, id, updatedto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  deletePost(@GetName() user, @Param('id') id: string) {
    return this.postService.deletePost(user.id, id);
  }
}
