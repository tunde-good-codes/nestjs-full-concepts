import { Controller, Get, Param, Query } from "@nestjs/common";
import { HelloService } from "./hello.service";

@Controller("hello")
export class HelloController {
  constructor(private readonly helloService: HelloService) {}
  @Get()
  getHello() {
    return this.helloService.getHello();
  }

  @Get("name-hello/:name")
  getHelloName(@Param("name") name: string): string {
    return this.helloService.getHelloWithName(name);
  }

  @Get("query")
  getQueryName(@Query("name") name: string): string {
    return this.helloService.getHelloWithName(name);
  }
}
