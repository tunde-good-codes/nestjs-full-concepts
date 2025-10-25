import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from "@nestjs/common";
import { AuthService } from "./auth.service";
import { RegisterDto } from "./dto/registerDto";
import { LoginDto } from "./dto/loginDto";
import { JwtAuthGuard } from "./guards/jwtAuthGuard";
import { CurrentUser } from "./decorators/currentUserDecorator";
import { Roles } from "./decorators/rolesDecorators";
import { UserRole } from "./entities/userEntities";
import { RolesGuard } from "./guards/rolesGuards";

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Post("register")
  create(@Body() registerDto: RegisterDto) {
    return this.authService.registerUsr(registerDto);
  }

  @Post("login")
  login(@Body() loginDto: LoginDto) {
    return this.authService.loginUser(loginDto);
  }

  @Post("refresh")
  refreshToken(@Body("refreshToken") refreshToken: string) {
    return this.authService.refreshToken(refreshToken);
  }

  @Get("user/:id")
  findUserById(@Param("id", ParseIntPipe) id: number) {
    return this.authService.getUserById(id);
  }

  @UseGuards(JwtAuthGuard)
  @Get("profile")
  getProfile(@CurrentUser() user: any) {
    return user;
  }

  @Post("create-admin")
  @Roles(UserRole.ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  createAdmin(@Body() registerDto: RegisterDto) {
    return this.authService.registerUsr(registerDto);
  }
}
