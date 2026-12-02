import{Controller,Post,Body,UsePipes,ValidationPipe} from '@nestjs/common';
import {AuthService} from './auth.service.js';
import {LoginDto} from './dto/login.dto.js';
import { LoginResponse } from './dto/loginResponse.js';

@Controller('auth')
export class AuthController{
    constructor(private readonly authService:AuthService){}

    // Public route: users log in here to GET a token, so it must not require one.
    @Post('login') 
    @UsePipes(new ValidationPipe({whitelist:true,forbidNonWhitelisted:true}))
    async login(@Body() dto:LoginDto):Promise<LoginResponse>{
        return this.authService.login(dto);
    }
}
