import { Module } from "@nestjs/common";
import { CommentController } from "./comments.controller.js";
import { CommentService } from "./comments.service.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Comment } from "./comments.entity.js";

@Module({
    imports:[TypeOrmModule.forFeature([Comment])],
    controllers:[CommentController],
    providers:[CommentService],
    exports:[CommentService]
})
export class CommentsModule {}
