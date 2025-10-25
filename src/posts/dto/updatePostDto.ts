import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class UpdatePostDto {
  @IsOptional()
  @IsNotEmpty({ message: "should not be null" })
  @IsString({ message: "must be string" })
  title?: string;
  @IsOptional()
  @IsNotEmpty({ message: "should not be null" })
  @IsString({ message: "must be string" })
  content?: string;
  @IsOptional()
  @IsNotEmpty({ message: "should not be null" })
  @IsString({ message: "must be string" })
  authorName?: string;
}
