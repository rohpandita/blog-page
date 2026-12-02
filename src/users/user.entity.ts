import { Entity,PrimaryGeneratedColumn,Column,CreateDateColumn,UpdateDateColumn } from "typeorm";

@Entity('users')
export class User {
    @PrimaryGeneratedColumn()
    id: number;
    @Column({unique: true,length: 50})
    username: string;
    @Column({unique: true})
    email: string
    @Column({select: false})
    password: string
    @Column({type: "text", nullable: true})
    bio: string | null
    @Column({type: "varchar", length: 255, nullable: true})
    image: string | null
    @CreateDateColumn({type: "timestamp"})
    createdAt: Date
    @UpdateDateColumn({type: "timestamp"})
    updatedAt: Date
}