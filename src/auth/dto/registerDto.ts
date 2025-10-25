import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from "class-validator";

export class RegisterDto {
  @IsEmail({}, { message: "enter a valid email" })
  email: string;

  @IsNotEmpty({ message: "name should not be null" })
  @IsString({ message: "name must be string" })
  @MinLength(3, { message: "name must has min 3 character" })
  @MaxLength(50, { message: " name must have max 50 characters" })
  name: string;

  @IsNotEmpty({ message: "password should not be null" })
  @MinLength(3, { message: "password must has min 3 character" })
  @MaxLength(50, { message: " password must have max 50 characters" })
  password: string;
}
