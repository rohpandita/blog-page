import { Entity,
         PrimaryGeneratedColumn,
         Column,
         ManyToOne,
         CreateDateColumn,
         Unique

 } from "typeorm";

import { User } from "../users/user.entity.js"; 
import { Article } from "../articles/articles.entity.js";

 @Entity('favourites')
 @Unique(['user','article'])
 export class Favourite{
    @PrimaryGeneratedColumn()
    id:number;

    @ManyToOne(()=>User,{onDelete:'CASCADE'})
    user:User;

    @ManyToOne(()=>Article,{onDelete:'CASCADE'})
    article:Article;

    @CreateDateColumn({type:'timestamp'})
    createdAt:Date;

 }