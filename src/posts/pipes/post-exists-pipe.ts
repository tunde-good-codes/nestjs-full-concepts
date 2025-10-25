import {
  ArgumentMetadata,
  Injectable,
  NotFoundException,
  PipeTransform,
} from "@nestjs/common";
import { PostsService } from "../posts.service";

@Injectable()
export class PostExistsPipe implements PipeTransform {
  constructor(private readonly postService: PostsService) {}

  transform(value: any, metadata: ArgumentMetadata) {
    try {
      this.postService.getSinglePost(value);
    } catch (e: any) {
      throw new NotFoundException(`Post with the ID ${value} not found`);
    }
    return value;
  }
}
