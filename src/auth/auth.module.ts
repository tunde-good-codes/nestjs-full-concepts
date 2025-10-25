import { Module } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { AuthController } from "./auth.controller";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "./entities/userEntities";
import { PassportModule } from "@nestjs/passport";
import { JwtModule } from "@nestjs/jwt";
import { JwtStrategy } from "./strategies/jwtStrategies";
import { RolesGuard } from "./guards/rolesGuards";

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    PassportModule,
    JwtModule.register({
      secret: process.env.REFRESH_TOKEN_SECRET || "fallback-secret", // Fixed this line

      signOptions: { expiresIn: "5h" },
    }),
  ], // available in the current scope

  providers: [AuthService, JwtStrategy, RolesGuard],
  controllers: [AuthController],
  exports: [AuthService, RolesGuard, JwtStrategy],
})
export class AuthModule {}
