import {Controller, Get,Post,Patch,Delete,Body,ParseIntPipe,UsePipes,ValidationPipe, Param, UseGuards, Req, ForbiddenException} from '@nestjs/common';
import {Request} from 'express';
import {UserService} from './user.service.js';
import {CreateUserDto} from './dto/create-user.dto.js';
import {UpdateUserDto} from './dto/update-user.dto.js';
import {ChangePasswordDto} from './dto/change-password.dto.js';
import {UserResponse} from './dto/user-response.dto.js';
import {JwtAuthGuard} from '../auth/guards/jwt-auth.gaurd.js';

interface RequestWithUser extends Request{
    user:{
        userId:number;
        email:string;};}

@Controller('users')
export class UserController {
    constructor(private readonly userService: UserService) {}

    // Users may only modify their own account
    private assertSelf(req:RequestWithUser, id:number){
        if(req.user.userId!==id){
            throw new ForbiddenException('You can only modify your own account');
        }
    }

    //CREATE USER
    @Post()
    @UsePipes(new ValidationPipe({whitelist: true, forbidNonWhitelisted: true}))
    createUser(@Body() Dto: CreateUserDto):Promise<UserResponse> {
        return this.userService.createUser(Dto);
    }

    //READ ALL USERS
    @Get()
    findAll():Promise<UserResponse[]>{
        return this.userService.findAll();

    }

    //READ ONE USER
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number):Promise<UserResponse> {
        return this.userService.findOne(id);
    }

    //UPDATE USER
    @Patch(':id')
    @UseGuards(JwtAuthGuard)
    @UsePipes(new ValidationPipe({whitelist: true, forbidNonWhitelisted: true}))
    updateUser(@Param('id', ParseIntPipe) id: number, @Req() req:RequestWithUser, @Body() Dto: UpdateUserDto):Promise<UserResponse> {
        this.assertSelf(req,id);
        return this.userService.updateUser(id, Dto);
    }

    //CHANGE PASSWORD
    @Patch(':id/password')
    @UseGuards(JwtAuthGuard)
    @UsePipes(new ValidationPipe({whitelist: true, forbidNonWhitelisted: true}))
    changePassword(@Param('id',ParseIntPipe)id:number, @Req() req:RequestWithUser, @Body() Dto:ChangePasswordDto):Promise<{message:string}>{
        this.assertSelf(req,id);
        return this.userService.changePassword(id,Dto);
    }

    //DELETE USER
    @Delete(':id')
    @UseGuards(JwtAuthGuard)
    removeUser(@Param('id',ParseIntPipe) id:number, @Req() req:RequestWithUser):Promise<{message:string}>{
        this.assertSelf(req,id);
        return this.userService.removeUser(id);
    }
}
