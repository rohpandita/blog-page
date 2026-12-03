import {PrimaryGeneratedColumn, Column, Entity, ManyToOne, JoinColumn,CreateDateColumn,UpdateDateColumn} from 'typeorm';

import { Article } from '../articles/articles.entity.js';
import { User } from '../users/user.entity.js';

@Entity('comments')
export class Comment {
    @PrimaryGeneratedColumn()
    id:Number;
    @Column({type:"text"})
    body:string;
    @ManyToOne(()=>User,{onDelete:"CASCADE"})
    author:User;
    @ManyToOne(()=>Article,{onDelete:"CASCADE"})
    article:Article;
    @CreateDateColumn({type: "timestamp"})
    createdAt: Date;
    @UpdateDateColumn({type: "timestamp"})
    updatedAt: Date;
}
