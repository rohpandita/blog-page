import { Injectable,NotFoundException,ForbiddenException } from "@nestjs/common";

import { InjectDataSource } from "@nestjs/typeorm";
import { DataSource } from "typeorm";
import { Comment } from "./comments.entity.js";
import {User} from "../users/user.entity.js";
import { Article } from "../articles/articles.entity.js";
import { CreateCommentDto } from "./dto/create-comment.dto.js";
import { UpdateCommentDto } from "./dto/update-comment.dto.js";

@Injectable()
export class CommentService{
    constructor(
        @InjectDataSource('primary') private readonly primaryDataSource: DataSource,
        @InjectDataSource('replica') private readonly replicaDataSource: DataSource,
    ){}

    //CREATE COMMENT
    async createComment(Dto:CreateCommentDto, userId:number, articleId:number):Promise<Comment>{
        const commentRepo = this.primaryDataSource.getRepository(Comment);
        const userRepo = this.primaryDataSource.getRepository(User);
        const articleRepo = this.primaryDataSource.getRepository(Article);

        const user= await userRepo.findOneBy({id:userId});

        if(!user){
            throw new NotFoundException('User not found');
        }

        const article=await articleRepo.findOneBy({id:articleId});

        if(!article){
            throw new NotFoundException('Article not found');
        }

        const newComment= commentRepo.create({...Dto,author:user,article:article});
        return await commentRepo.save(newComment);
    }

    //READ ALL COMMENTS FOR AN ARTICLE
    async findAllByArticle(articleId:number):Promise<Comment[]>{
        const commentRepo= this.replicaDataSource.getRepository(Comment);
        return await commentRepo.find({where:{article:{id:articleId}}, relations:{author:true},order:{createdAt:"DESC"}});
    }

    //READ SINGLE COMMENT
    async findOne(id:number):Promise<Comment>{
        const commentRepo= this.replicaDataSource.getRepository(Comment);
        const comment= await commentRepo.findOne({where:{id:id},relations:{author:true}});
        if(!comment){
            throw new NotFoundException('Comment not found');
        }

        return comment;
    }

    //UPDATE COMMENT
    async updateComment(id:number, Dto:UpdateCommentDto, userId:number):Promise<Comment>{
        const commentRepo= this.primaryDataSource.getRepository(Comment);
        const comment= await commentRepo.findOne({where:{id:id},relations:{author:true}});
        if(!comment){
            throw new NotFoundException('Comment not found');
        }

        if(comment.author.id!==userId){
            throw new ForbiddenException('You are not allowed to update this comment');
        }

        comment.body=Dto.body!;
        await commentRepo.save(comment);

        return commentRepo.findOneOrFail({where:{id:id},relations:{author:true}});
    }

    //DELETE COMMENT
    async deleteComment(id:number,userId:number):Promise<{message:string}>{
        const commentRepo= this.primaryDataSource.getRepository(Comment);
        const comment= await commentRepo.findOne({where:{id:id},relations:{author:true}});

        if(!comment){
            throw new NotFoundException('Comment not found');
        }

        if(comment.author.id!==userId){
            throw new ForbiddenException('You are not allowed to delete this comment');
        }

        await commentRepo.remove(comment);
        return {message:'Comment deleted successfully'};
    }
}