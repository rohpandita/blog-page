import { Controller,
         Get,
         Put,
         Patch,
         Post,
         Delete,
         Body,
         Param,
         ParseIntPipe,UseGuards,Req} from "@nestjs/common";
import type {Request} from 'express';
import {FavouriteService} from './favourites.service.js'
import {Favourite} from './favourites.entity.js';
import { JwtAuthGuard } from "../auth/guards/jwt-auth.gaurd.js";
import { User } from "../users/user.entity.js";
interface AuthenticatedRequest extends Request{
    user:{userId:number;email:string;}
}

@Controller()
@UseGuards(JwtAuthGuard)
export class FavouriteController{
    constructor(
        private readonly favouriteService:FavouriteService,
    ){}

    //add an article to favourites
    @Post('articles/:articleId/favourite')
    async addFavourite(@Param('articleId',ParseIntPipe) articleId:number, @Req() req:AuthenticatedRequest):Promise<Favourite>{
        return await this.favouriteService.addFavourite(req.user.userId,articleId);
    }

    //remove an article from favorites
    @Delete('articles/:articleId/favourite')
    async removeFavourite(@Param('articleId',ParseIntPipe) articleId:number, @Req() req:AuthenticatedRequest):Promise<{message:string}>{
        return await this.favouriteService.removeFavourites(req.user.userId,articleId);
    }

    //Get all articles favourited by the authenticated user
    @Get('favourites')
    async findAllUser(@Req() req:AuthenticatedRequest):Promise<Favourite[]>{
        return await this.favouriteService.findAllByUser(req.user.userId);
    }

    //check whether an article is favourited
    @Get('articles/:articleId/favourite')
    async isFavourite(@Param('articleId',ParseIntPipe) articleId:number, @Req() req:AuthenticatedRequest):Promise<boolean>{
        return await this.favouriteService.isFavourited(req.user.userId,articleId);

    }
}