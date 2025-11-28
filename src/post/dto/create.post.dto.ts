import { IsNotEmpty, IsString, ValidateIf } from 'class-validator';

export class CreatePostDto {
  @IsNotEmpty()
  @IsString()
  title: string;

  @ValidateIf((obj) => obj.title && obj.title.split(/\s+/).length <= 100)
  @IsString()
  @IsNotEmpty()
  description: string;
}

//if title length is more than the 100 words then make the descp option dont do any custom work just use dto validator to achieve that feature .
