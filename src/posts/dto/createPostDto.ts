import { IsNotEmpty, IsString, MinLength } from "class-validator";

export class CreatePostDto {
  @MinLength(5, { message: "content must be more than 5 characters" })
  @IsNotEmpty({ message: "should not be null" })
  @IsString({ message: "must be string" })
  title: string;
  @IsNotEmpty({ message: "should not be null" })
  @IsString({ message: "must be string" })
  content: string;
  @IsNotEmpty({ message: "should not be null" })
  @IsString({ message: "must be string" })
  authorName: string;
}
