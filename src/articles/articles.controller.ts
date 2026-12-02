import {Get,
        Post, 
        Body, 
        Param,
        Delete,
        Controller, 
        UseGuards,
        Patch,
        ParseIntPipe,
        UsePipes,
        ValidationPipe,
        Req
    } from "@nestjs/common";

import {Request} from 'express';
import {ArticleService} from "./articles.service.js";
import {CreateArticleDto} from "./dto/create-article.dto.js";
import {UpdateArticleDto} from "./dto/update-article.dto.js";
import {JwtAuthGuard} from "../auth/guards/jwt-auth.gaurd.js";
import {Article} from "./articles.entity.js";

interface RequestWithUser extends Request{
    user:{
        userId:number;
        email:string;};}


@Controller('articles')
export class ArticleController{
    constructor(private readonly articleService:ArticleService){}

    //CREATE ARTICLE
    @Post()
    @UseGuards(JwtAuthGuard)
    @UsePipes(new ValidationPipe({whitelist:true, forbidNonWhitelisted:true}))
    async createArticle(@Body() Dto:CreateArticleDto,@Req() req:RequestWithUser):Promise<Article>{
        return await this.articleService.createArticle(Dto,req.user.userId);
    }


    //READ ALL ARTICLES
    @Get()
    async findAll():Promise<Article[]>{
        return await this.articleService.findAll();
    }

    //READ ONE ARTICLE
    @Get(':id')
    async findOne(@Param('id', ParseIntPipe) id:number):Promise<Article>{
        return await this.articleService.findOne(id);
    }

    //UPDATE ARTICLE
    @Patch(":id")
    @UseGuards(JwtAuthGuard)
    @UsePipes(new ValidationPipe({whitelist:true, forbidNonWhitelisted:true}))
    async updateArticle(@Param('id',ParseIntPipe) id:number,@Req() req:RequestWithUser,@Body() Dto:UpdateArticleDto):Promise<Article>{
        return await this.articleService.updateArticle(id,req.user.userId,Dto);
    }

    //DELETE ARTICLE
    @Delete(":id")
    @UseGuards(JwtAuthGuard)
    async removeArticle(@Param('id', ParseIntPipe) id:number,@Req() req:RequestWithUser):Promise<{message:string}>{
        return await this.articleService.removeArticle(id,req.user.userId);
    }
}

