import { Entity, Column, ManyToOne } from 'typeorm';

import { BaseEntity } from 'src/BaseEntity';
import { Posts } from 'src/post/entities/post.entity';
import { User } from 'src/users/entities/user.entity';

@Entity()
export class Comment extends BaseEntity {
  @Column({ nullable: true })
  text: string;

  @ManyToOne(() => User, (user) => user.comments, { onDelete: 'CASCADE' })
   
  user: User;

  @ManyToOne(() => Posts, (post) => post.comments, { onDelete: 'CASCADE' })
  post: Posts;
}
