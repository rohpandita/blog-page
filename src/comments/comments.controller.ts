import { Controller,
         Body, 
         Param,
         Get,
         Put,
         Patch,
         Delete,
         Post,
         ParseIntPipe,
         UsePipes,
         ValidationPipe,
         UseGuards,
         Req } from "@nestjs/common";

import type {Request} from "express";
import { CommentService } from "./comments.service.js";
import {CreateCommentDto} from "./dto/create-comment.dto.js";
import {UpdateCommentDto} from "./dto/update-comment.dto.js";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.gaurd.js";
import { Comment } from "./comments.entity.js";

interface AuthenticatedRequest extends Request {
    user: {
        userId: number;
        email: string;
    };
}

@Controller()
export class CommentController{
    constructor(private readonly commentService:CommentService){}

    //CREATE COMMENT
    @Post('articles/:articleId/comments')
    @UseGuards(JwtAuthGuard)
    @UsePipes(new ValidationPipe({whitelist:true, forbidNonWhitelisted:true}))
    async creatComment(@Param('articleId',ParseIntPipe) articleId:number,@Body() Dto:CreateCommentDto,@Req() req:AuthenticatedRequest):Promise<Comment>{
        const userId=req.user.userId;
        return await this.commentService.createComment(Dto,userId,articleId);
    }

    //READ ALL COMMENTS FOR AN ARTICLE
    @Get('articles/:articleId/comments')
    async findAllByArticle(@Param('articleId',ParseIntPipe) articleId:number):Promise<Comment[]>{
        return await this.commentService.findAllByArticle(articleId);

    }

    //READ ONE COMMENT FOR AN ARTICLE
    @Get('comments/:id')
    async findOne(@Param('id',ParseIntPipe) id:number):Promise<Comment>{
        return await this.commentService.findOne(id);
    }

    //UPDATE COMMENT
    @Patch('comments/:id')
    @UseGuards(JwtAuthGuard)
    @UsePipes(new ValidationPipe())
    async updateComment(@Param('id',ParseIntPipe) id:number, @Req() req:AuthenticatedRequest,@Body() Dto:UpdateCommentDto):Promise<Comment>{
        return await this.commentService.updateComment(id,Dto,req.user.userId);
    }

    //DELETE COMMENT
    @Delete('comments/:id')
    @UseGuards(JwtAuthGuard)
    async removeComment(@Param('id',ParseIntPipe) id:number,@Req() req:AuthenticatedRequest):Promise<{message:string}>{
        return await this.commentService.deleteComment(id,req.user.userId);
    }
}