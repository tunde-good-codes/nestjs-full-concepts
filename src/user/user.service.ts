import { Injectable } from "@nestjs/common";
import { HelloService } from "src/hello/hello.service";

@Injectable()
export class UserService {
  constructor(private readonly helloService: HelloService) {}

  getAllUsers() {
    return [
      {
        id: 1,
        name: "ayo",
      },
      {
        id: 2,
        name: "bayo",
      },
      {
        id: 3,
        name: "tayo",
      },
      {
        id: 4,
        name: "dayo",
      },
    ];
  }

  getAUserById(id: number) {
    const user = this.getAllUsers().find((user) => user?.id === id);
    return user;
  }

  getHelloMessage(id: number) {
    const user = this.getAUserById(id);
    if (!user) {
      return "no user found ";
    }

    return this.helloService.getHelloWithName(user.name);
  }
}
