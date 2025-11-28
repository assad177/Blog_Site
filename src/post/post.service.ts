import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { UpdatePostDto } from './dto/update.post.dto';
import { Posts } from './entities/post.entity';
import { User } from 'src/users/entities/user.entity';
import { CreatePostDto } from './dto/create.post.dto';

@Injectable()
export class PostService {
  constructor(
    @InjectRepository(Posts) private postrepo: Repository<Posts>,
    @InjectRepository(User) private userrepo: Repository<User>,
  ) {}

  async createPost(userid: any, postdto: CreatePostDto) {
    const user = await this.userrepo.findOne({ where: { id: userid } });
    console.log('Received DTO:', postdto);

    if (!user) throw new Error('User Not found');
    return await this.postrepo.save({ ...postdto, user });
  }

  async updatePost(userid: string, postid: string, updatedto: UpdatePostDto) {
    const post = await this.postrepo.findOne({
      where: { id: postid },
      relations: ['user'],
    });
    if (!post || post.user.id !== userid) throw new Error('post not found');
    Object.assign(post, updatedto);
    await this.postrepo.save(post);
  }

  async deletePost(userid: string, postid: string) {
    const post = await this.postrepo.findOne({
      where: { id: postid },
      relations: ['user'],
    });
    if (!post || post.user.id !== userid) throw new Error('post not found');
    await this.postrepo.delete(post.id);
  }
}
