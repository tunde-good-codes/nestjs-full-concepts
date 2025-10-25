import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User, UserRole } from "./entities/userEntities";
import { RegisterDto } from "./dto/registerDto";
import * as bcrypt from "bcrypt";
import { LoginDto } from "./dto/loginDto";
import { JwtService } from "@nestjs/jwt";
@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private userRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async registerUsr(registerDto: RegisterDto) {
    const existingUser = await this.userRepository.findOne({
      where: { email: registerDto.email },
    });

    if (existingUser) {
      throw new ConflictException(
        "this email already exists. register with a new email"
      );
    }

    const hashedPassword = await this.hashPassword(registerDto.password);

    const newlyCreatedUser = {
      email: registerDto.email,
      name: registerDto.name,
      password: hashedPassword,
      role: UserRole.USER,
    };

    const savedUser = await this.userRepository.save(newlyCreatedUser);
    const { password, ...result } = savedUser;
    return {
      user: result,
      message: "registration successful. logon to continue",
    };
  }
  async registerAdminUsr(registerDto: RegisterDto) {
    const existingUser = await this.userRepository.findOne({
      where: { email: registerDto.email },
    });

    if (existingUser) {
      throw new ConflictException(
        "this email already exists. register with a new email"
      );
    }

    const hashedPassword = await this.hashPassword(registerDto.password);

    const newlyCreatedUser = {
      email: registerDto.email,
      name: registerDto.name,
      password: hashedPassword,
      role: UserRole.ADMIN,
    };

    const savedUser = await this.userRepository.save(newlyCreatedUser);
    const { password, ...result } = savedUser;
    return {
      user: result,
      message: "registration successful. logon to continue",
    };
  }

  async loginUser(loginDto: LoginDto) {
    const user = await this.userRepository.findOne({
      where: { email: loginDto.email },
    });

    if (!user) {
      throw new NotFoundException("no user with this email");
    }

    const verifiedPassword = await this.verifyPassword(
      loginDto.password,
      user.password
    );

    if (!verifiedPassword) {
      throw new ConflictException("password mismatch");
    }
    const tokens = this.generateUserTokens(user);
    const { password, ...result } = user;

    return {
      user: result,
      message: "login successfully",
      tokens,
    };
  }

  async refreshToken(refreshToken: string) {
    try {
      const payload = this.jwtService.verify(refreshToken, {
        secret: process.env.REFRESH_TOKEN_SECRET,
      });

      const user = await this.userRepository.findOne({
        where: { id: payload.userId },
      });

      if (!user) {
        throw new NotFoundException("invalid  token");
      }
      const accessToken = await this.generateAccessToken(user);
      return { accessToken };
    } catch (e: any) {
      throw new UnauthorizedException("invalid token - internal server error");
    }
  }

  async getUserById(id: number) {
    const user = await this.userRepository.findOne({
      where: {
        id,
      },
    });
    if (!user) {
      throw new NotFoundException("user not found with the id");
    }

    const { password, ...data } = user;
    return {
      data,
      message: "user fetched",
    };
  }
  private async hashPassword(password: string): Promise<string> {
    return await bcrypt.hash(password, 10);
  }

  private async verifyPassword(plainPassword: string, hashedPassword: string) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  private generateUserTokens(user: User) {
    return {
      accessToken: this.generateAccessToken(user),
      refreshToken: this.generateRefreshToken(user),
    };
  }
  private generateAccessToken(user: User): string {
    const payload = {
      email: user.email,
      role: user.email,
      userId: user.id,
    };

    return this.jwtService.sign(payload, {
      secret: process.env.REFRESH_TOKEN_SECRET,
      expiresIn: "15m",
    });
  }
  private generateRefreshToken(user: User): string {
    const payload = {
      userId: user.id,
    };

    return this.jwtService.sign(payload, {
      secret: process.env.REFRESH_TOKEN_SECRET,
      expiresIn: "7d",
    });
  }
}
