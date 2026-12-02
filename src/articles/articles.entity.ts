import { 
    Entity,
    Column,
    PrimaryGeneratedColumn,
    ManyToMany,
    ManyToOne,
    JoinTable,
    CreateDateColumn,
    UpdateDateColumn } from "typeorm";

import { User } from "../users/user.entity.js";
import { Tag } from "../tag/tag.entity.js";

@Entity('articles')
export class Article {
    @PrimaryGeneratedColumn()
    id: number;
    @Column({ unique: true })
    slug:string;
    @Column()
    title: string;
    @Column({type: "text"})
    description: string
    @Column({type: "text"})
    body: string
    @ManyToOne(() => User,{onDelete: "CASCADE"})
    author: User;
    @ManyToMany(()=>Tag)
    @JoinTable({name: "article_tags"})
    tags: Tag[];
    @CreateDateColumn({type: "timestamp"})
    createdAt: Date
    @UpdateDateColumn({type: "timestamp"})
    updatedAt: Date
}
