import { Module } from "@nestjs/common";
import { HelloService } from "./hello.service";
import { HelloController } from "./hello.controller";

@Module({
  providers: [HelloService],
  controllers: [HelloController],
  imports: [], // import other modules if needed
  exports: [HelloService], // export services if needed in other modules - available to be consumed throughout the app
})
export class HelloModule {}
