import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  UseGuards,
} from "@nestjs/common";
import { PostsService } from "./posts.service";
//import type { Post as Promise } from "./interfaces/post-interface";
import { CreatePostDto } from "./dto/createPostDto";
import { PostExistsPipe } from "./pipes/post-exists-pipe";
import { Post as PostEntities } from "./entities/postEntities";
import { UpdatePostDto } from "./dto/updatePostDto";
import { CurrentUser } from "src/auth/decorators/currentUserDecorator";
import { JwtAuthGuard } from "src/auth/guards/jwtAuthGuard";

@Controller("posts")
export class PostsController {
  constructor(private readonly postService: PostsService) {}

  @Get()
  async getAll(): Promise<PostEntities[]> {
    return await this.postService.getAllPost();
  }

  @Get("special")
  async getAPost(
    @Query("search") search?: string
  ): Promise<PostEntities[] | PostEntities> {
    if (!search) {
      return await this.postService.getAllPost();
    }
    return (await this.postService.getAllPost()).filter(
      (post) => post.title.toLowerCase() === search
    );
  }

  @Get(":id")
  getOnePost(
    @Param("id", ParseIntPipe, PostExistsPipe) id: number
  ): Promise<PostEntities> {
    return this.postService.getSinglePost(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(
    @Body() createPostData: CreatePostDto,
    @CurrentUser() user: any
  ): Promise<PostEntities> {
    return this.postService.create(createPostData, user);
  }
  @UseGuards(JwtAuthGuard)
  @Put(":id")
  async update(
    @Param("id", ParseIntPipe, PostExistsPipe) id: number,
    @Body() updateData: UpdatePostDto,
    @CurrentUser() user: any
  ): Promise<PostEntities> {
    return await this.postService.update(id, updateData, user);
  }

  @Delete(":id")
  @HttpCode(HttpStatus.NO_CONTENT)
  async deletePost(@Param("id", ParseIntPipe) id: number): Promise<void> {
    await this.postService.remove(id);
  }
}
