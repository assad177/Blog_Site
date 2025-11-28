import { Exclude } from 'class-transformer';
import { Role } from 'src/auth/enums/role.enum';
import { BaseEntity } from 'src/BaseEntity';
import { Comment } from 'src/comments/entities/comment.entity';
import { Posts } from 'src/post/entities/post.entity';
import { Entity, Column, OneToMany } from 'typeorm';
@Entity()
export class User extends BaseEntity {
  @Column()
  username: string;

  @Column({ unique: true })
  email: string;

  @Column({
    select: false,
  })
  password: string;

  @Column({ default: 'user' })
  role: string;

  @OneToMany(() => Posts, (post) => post.user)
  posts: [];

  @OneToMany(() => Comment, (comment) => comment.user)
  comments: Comment[];
}
