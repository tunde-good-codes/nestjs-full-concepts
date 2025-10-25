import { Injectable, NotFoundException } from "@nestjs/common";
//import { Post } from "./interfaces/post-interface";
import { InjectRepository } from "@nestjs/typeorm";
import { Post } from "./entities/postEntities";
import { Repository } from "typeorm";
import { CreatePostDto } from "./dto/createPostDto";
import { UpdatePostDto } from "./dto/updatePostDto";
import { User } from "src/auth/entities/userEntities";

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post) private postsRepository: Repository<Post>
  ) {}

  async getAllPost(): Promise<Post[]> {
    return await this.postsRepository.find({
      relations: ["authorName"],
    });
  }

  async getSinglePost(id: number): Promise<Post> {
    const post = await this.postsRepository.findOneBy({
      where: { id },
      relations: ["authorName"],
    });

    if (!post) {
      throw new NotFoundException("post with id not found");
    }
    return post;
  }

  async create(createPostData: CreatePostDto, authorName: User): Promise<Post> {
    const newPost = this.postsRepository.create({
      title: createPostData.title,
      content: createPostData.content,
      authorName,
    });
    await this.postsRepository.save(newPost);

    return newPost;
  }
  async update(id: number, updatePostData: UpdatePostDto): Promise<Post> {
    const findPostToEdit = await this.getSinglePost(id);

    if (!findPostToEdit) {
      throw new NotFoundException(`Post with the given ID ${id} was not found`);
    }

    if (updatePostData.title) {
      findPostToEdit.title = updatePostData.title;
    }
    if (updatePostData.content) {
      findPostToEdit.content = updatePostData.content;
    }
    
    return await this.postsRepository.save(findPostToEdit);
  }

  async remove(id: number): Promise<void> {
    const findPostToDelete = await this.getSinglePost(id);
    if (!findPostToDelete) {
      throw new NotFoundException("post with the id not found");
    }
    await this.postsRepository.remove(findPostToDelete);
  }

  // private getNextId(): number {
  //   return this.posts.length > 0
  //     ? Math.max(...this.posts.map((post) => post.id)) + 1
  //     : 1;
  // }
}
