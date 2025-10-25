import { Injectable } from "@nestjs/common";

@Injectable()
export class HelloService {
  getHello(): string {
    return "hello nest js";
  }

  getHelloWithName(name: string): string {
    return `hello, what is your name?  ${name} `;
  }
}
