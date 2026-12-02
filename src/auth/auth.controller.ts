import{Controller,Post,Body,UseGuards,Request,UsePipes,ValidationPipe} from '@nestjs/common';
import {AuthService} from './auth.service.js';
import {LoginDto} from './dto/login.dto.js';
import {JwtAuthGuard} from './guards/jwt-auth.gaurd.js';
import { LoginResponse } from './dto/loginResponse.js';

@Controller('auth')
export class AuthController{
    constructor(private readonly authService:AuthService){}

    @Post('login') 
    @UsePipes(new ValidationPipe({whitelist:true,forbidNonWhitelisted:true}))
    @UseGuards(JwtAuthGuard)
    async login(@Body() dto:LoginDto):Promise<LoginResponse>{
        return this.authService.login(dto);
    }
}

