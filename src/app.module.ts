import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { ConfigModule } from "@nestjs/config";
import { HelloModule } from "./hello/hello.module";
import { UserModule } from "./user/user.module";
import { PostsModule } from "./posts/posts.module";
import appConfig from "./config/app.config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Post } from "./posts/entities/postEntities";
import { User } from "./auth/entities/userEntities";
import { AuthModule } from "./auth/auth.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, //makes env file available app wide
      load: [appConfig],
    }),

    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: "postgres",
        url: process.env.DATABASE_URL,
        autoLoadEntities: true,
        synchronize: true, // set to false in production
        ssl: {
          rejectUnauthorized: false, // needed for Neon
        },
        entities: [Post, User],
      }),
    }),

    HelloModule,
    UserModule,
    PostsModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
