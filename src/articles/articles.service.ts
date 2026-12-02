import {Injectable,NotFoundException,ForbiddenException} from '@nestjs/common';
import {InjectDataSource} from '@nestjs/typeorm';
import {DataSource,In,Repository} from 'typeorm';
import slugify from 'slugify';
import {Article} from './articles.entity.js';
import {User} from '../users/user.entity.js';
import {Tag} from '../tag/tag.entity.js';
import {CreateArticleDto} from './dto/create-article.dto.js';
import {UpdateArticleDto} from './dto/update-article.dto.js';

@Injectable()
export class ArticleService{
    constructor(
        @InjectDataSource('primary') private readonly primaryDataSource: DataSource,
        @InjectDataSource('replica') private readonly replicaDataSource: DataSource,
    ){}

    // Slugs must be unique: "my-post", then "my-post-2", "my-post-3", ...
    private async generateUniqueSlug(title:string, repo:Repository<Article>, excludeId?:number):Promise<string>{
        const base = slugify(title,{lower:true,strict:true}) || 'article';
        let slug = base;
        let counter = 1;
        while(true){
            const existing = await repo.findOne({where:{slug},select:{id:true}});
            if(!existing || existing.id===excludeId){
                return slug;
            }
            counter++;
            slug = `${base}-${counter}`;
        }
    }

    //CREATE ARTICLE
    async createArticle(Dto:CreateArticleDto, userId:number):Promise<Article>{
        const articleRepository = this.primaryDataSource.getRepository(Article);
        const tagRepository = this.primaryDataSource.getRepository(Tag);
        const userRepository = this.primaryDataSource.getRepository(User);
        const user = await userRepository.findOneBy({id: userId});

        if(!user){
            throw new NotFoundException('User not found');
        }

        let tags:Tag[]=[];

        if(Dto.tagIds?.length){
            tags=await tagRepository.findBy({id: In(Dto.tagIds)});

            if(tags.length!==new Set(Dto.tagIds).size){
                throw new NotFoundException('One or more tags not found');
            }
        }

        const slug = await this.generateUniqueSlug(Dto.title, articleRepository);

        const {tagIds: _tagIds, ...articleData} = Dto;
        const newArticle = articleRepository.create({...articleData,slug,author:user,tags});

        return await articleRepository.save(newArticle);

    }

    //READ ALL ARTICLES
    async findAll():Promise<Article[]>{
        const articleRepo= this.replicaDataSource.getRepository(Article);
        return await articleRepo.find({relations:{'author':true,'tags':true}});

    }

    //READ ONE ARTICLE
    async findOne(id:number):Promise<Article>{
        const articleRepo= this.replicaDataSource.getRepository(Article);
        const article= await articleRepo.findOne({where:{id},relations:{'author':true,'tags':true}});
        if(!article){
            throw new NotFoundException('Article not found');
        }
        

        return article;
    }

    //UPDATE ARTICLE
    async updateArticle(id:number,userID:number,Dto:UpdateArticleDto):Promise<Article>{
        const articleRepo= this.primaryDataSource.getRepository(Article);
        const tagRepo= this.primaryDataSource.getRepository(Tag);
        const article= await articleRepo.findOne({where:{id},relations:{'author':true,'tags':true}});

        if(!article){
            throw new NotFoundException('Article not found');
        }

        if(article.author.id!==userID){
            throw new ForbiddenException('You are not authorized to update this article');
        }

        if(Dto.title!==undefined){
            article.title=Dto.title;
            article.slug=await this.generateUniqueSlug(Dto.title, articleRepo, article.id);
        }

        if(Dto.description!==undefined){
            article.description=Dto.description;
        }

        if(Dto.body!==undefined){
            article.body=Dto.body;
        }

        if(Dto.tagIds!==undefined){
            const tags=await tagRepo.findBy({id:In(Dto.tagIds)});

            if(tags.length!==new Set(Dto.tagIds).size){
                throw new NotFoundException('One or more tags not found');
            }

            article.tags=tags;
        }

        await articleRepo.save(article);
        return await articleRepo.findOneOrFail({where:{id},relations:{'author':true,'tags':true}});

    }

    //DELETE ARTICLE
    async removeArticle(id:number,userID:number):Promise<{message:string}>{
        const articleRepo= this.primaryDataSource.getRepository(Article);
        const article= await articleRepo.findOne({where:{id},relations:{'author':true}});

        if(!article){
            throw new NotFoundException('Article not found');
        }

        if(article.author.id!==userID){
            throw new ForbiddenException('You are not authorized to delete this article');
        }

        await articleRepo.remove(article);
        return {message:'Article deleted successfully'};
    }


}



