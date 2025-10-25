import { Module } from "@nestjs/common";
import { UserService } from "./user.service";
import { HelloModule } from "src/hello/hello.module";
import { UserController } from "./user.controller";

@Module({
  providers: [UserService],
  controllers: [UserController],
  imports: [HelloModule],
})
export class UserModule {}
