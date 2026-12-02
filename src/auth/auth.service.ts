import {Injectable,UnauthorizedException} from '@nestjs/common';
import {InjectDataSource} from '@nestjs/typeorm';
import {DataSource} from 'typeorm';
import {User} from '../users/user.entity.js';
import * as bcrypt from 'bcrypt';
import {JwtService} from '@nestjs/jwt';
import {LoginDto} from './dto/login.dto.js';
import {LoginResponse} from './dto/loginResponse.js';

@Injectable()
export class AuthService{
    constructor(
        @InjectDataSource('primary') private readonly primaryDataSource: DataSource,
        @InjectDataSource('replica') private readonly replicaDataSource: DataSource,
        private readonly jwtService: JwtService
    ){}

    async login(dto:LoginDto): Promise<LoginResponse>{
        const userRepo=this.primaryDataSource.getRepository(User);
        const user = await userRepo.findOne({where:{email:dto.email}, 
            select:{'id':true,'email':true,'username':true,'password':true}}); 
        if(!user){throw new UnauthorizedException('Invalid credentials');}   
        
        const isPasswordValid= await bcrypt.compare(dto.password,user.password);
        if(!isPasswordValid){throw new UnauthorizedException('Invalid credentials');}

        const payLoad={sub:user.id,email:user.email};
        const accessToken=await this.jwtService.signAsync(payLoad);

        return {access_token:accessToken,user:{id:user.id,username:user.username,email:user.email}};
    }
}