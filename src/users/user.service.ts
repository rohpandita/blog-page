import {Injectable,NotFoundException,ConflictException,UnauthorizedException} from '@nestjs/common';
import {InjectDataSource} from '@nestjs/typeorm';
import {DataSource} from 'typeorm';
import {User} from './user.entity.js';
import * as bcrypt from 'bcrypt';
import {CreateUserDto} from './dto/create-user.dto.js';
import {UpdateUserDto} from './dto/update-user.dto.js';
import {ChangePasswordDto} from './dto/change-password.dto.js';

@Injectable()
export class UserService {
    constructor(
        @InjectDataSource('primary') private readonly primaryDataSource: DataSource,
        @InjectDataSource('replica') private readonly replicaDataSource: DataSource,
    ){}

    //CREATE USER
    async createUser(Dto: CreateUserDto): Promise<User> {
        const userRepository = this.primaryDataSource.getRepository(User);
        const existingUser = await userRepository.findOne({
                where: [
                    { email: Dto.email },
                    { username: Dto.username }
                ]
            });
        if(existingUser){
            throw new ConflictException(
                existingUser.email === Dto.email
                    ? 'User with this email already exists'
                    : 'Username is already taken'
            );
        }
        
        const hashedPassword= await bcrypt.hash(Dto.password, 12);
        const newUser = userRepository.create({...Dto, password: hashedPassword});
        const savedUser = await userRepository.save(newUser);
        const {password: _password, ...userWithoutPassword} = savedUser;
        return userWithoutPassword as User;
    }

    //READ ALL USERS
    async findAll():Promise<User[]> {
        const users = await this.replicaDataSource.getRepository(User).find();
        return users.map(user => {
            const {password: _password, ...userWithoutPassword} = user;
            return userWithoutPassword as User;
        });
    }

    //READ ONE USER
    async findOne(id:number):Promise<User>{
        const user = await this.replicaDataSource.getRepository(User).findOneBy({id});
        if(!user){
            throw new NotFoundException('User not found');
        }
        const {password: _password, ...userWithoutPassword} = user;
        return userWithoutPassword as User;
    }

    //UPDATE USER
    async updateUser(id:number,Dto:UpdateUserDto):Promise<User>{
        const userRepo = this.primaryDataSource.getRepository(User);
        const user = await userRepo.findOneBy({id});

        if(!user){
            throw new NotFoundException('User not found');
        }

        if(Dto.username && Dto.username !== user.username){
            const taken = await userRepo.findOneBy({username: Dto.username});
            if(taken){
                throw new ConflictException('Username is already taken');
            }
        }

        await userRepo.update(id, Dto);
        const updatedUser = await userRepo.findOneByOrFail({id});
        const {password: _password, ...userWithoutPassword} = updatedUser;
        return userWithoutPassword as User;

    }

    //CHANGE PASSWORD
    async changePassword(id:number,Dto:ChangePasswordDto):Promise<{message:string}>{
        const userRepo= this.primaryDataSource.getRepository(User);
        const user = await userRepo.findOne({where: {id}, select: {id: true, password: true}});

        if(!user){
            throw new NotFoundException('User not found');
        }
        
        const isPasswordValid = await bcrypt.compare(Dto.currentPassword, user.password);
        if(!isPasswordValid){
            throw new UnauthorizedException('Current password is incorrect');
        }

        const hashedNewPassword = await bcrypt.hash(Dto.newPassword, 12);
        await userRepo.update(id, {password: hashedNewPassword});
        return {message: 'Password changed successfully'};

    }

    async removeUser(id:number):Promise<{message:string}>{
        const userRepo = this.primaryDataSource.getRepository(User);
        const user = await userRepo.findOneBy({id});

        if(!user){
            throw new NotFoundException('User not found');
        }

        await userRepo.remove(user);
        return {message: 'User removed successfully'};
    }

}
