import { Injectable,
         NotFoundException,
         ConflictException

 } from "@nestjs/common";

import { InjectDataSource } from "@nestjs/typeorm";
import { DataSource } from "typeorm";
import {Favourite} from "./favourites.entity.js"
import { User } from "../users/user.entity.js";
import { Article } from "../articles/articles.entity.js";

@Injectable()
export class FavouriteService{
    constructor(
        @InjectDataSource('primary') private readonly primaryDataSource: DataSource,
        @InjectDataSource('replica') private readonly replicaDataSource: DataSource,
    ){}

    //Add an Article to Favourites
    async addFavourite(userId:number,articleId:number):Promise<Favourite>{
        const userRepo= this.primaryDataSource.getRepository(User);
        const articleRepo= this.primaryDataSource.getRepository(Article);
        const favouriteRepo= this.primaryDataSource.getRepository(Favourite);

        const user = await userRepo.findOneBy({id:userId});

        if(!user){ throw new NotFoundException("User Not Found");}

        const article= await articleRepo.findOneBy({id:articleId});

        if(!article){throw new NotFoundException("Article Not Found");}

        const existingFavourite=await favouriteRepo.findOne({
            where:{
                user:{id:userId},article:{id:articleId}
            }
        });

        if(existingFavourite){throw new ConflictException("Article Already Favourited");}

        const favourite=favouriteRepo.create({user,article});

        return favouriteRepo.save(favourite);

    }

    //Remove an Article From Favourites
    async removeFavourites(userId:number,articleId:number):Promise<{message:string}>{
        const favouriteRepo= this.primaryDataSource.getRepository(Favourite);
        const favourite=await favouriteRepo.findOne({
            where:{
                user:{id:userId},
                article:{id:articleId}
            }
        });

        if(!favourite){throw new NotFoundException("Favourite Not Found");}
        await favouriteRepo.remove(favourite);

        return {message:"Article Removed From Favourites"};

    }

    //Get all articles favourited by a user
    async findAllByUser(userId:number):Promise<Favourite[]>{
        return await this.replicaDataSource.getRepository(Favourite).find({
            where:{user:{id:userId}},
            relations:{article:true},
            order:{createdAt:'DESC'}
        });
    }

    //check whether an article is favourited
    async isFavourited(userId:number,articleId:number):Promise<boolean>{
        const favourited = await this.replicaDataSource.getRepository(Favourite).findOne({
            where:{user:{id:userId},article:{id:articleId}}
        });

        return !!favourited;
    }
}