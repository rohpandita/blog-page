import {Controller, Get,Post,Patch,Delete,Body,ParseIntPipe,UsePipes,ValidationPipe, Param} from '@nestjs/common';
import {UserService} from './user.service.js';
import {CreateUserDto} from './dto/create-user.dto.js';
import {UpdateUserDto} from './dto/update-user.dto.js';
import {ChangePasswordDto} from './dto/change-password.dto.js';
import {User} from './user.entity.js';
import {UserResponse} from './dto/user-response.dto.js';

@Controller('users')
export class UserController {
    constructor(private readonly userService: UserService) {}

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
    @UsePipes(new ValidationPipe({whitelist: true, forbidNonWhitelisted: true}))
    updateUser(@Param('id', ParseIntPipe) id: number, @Body() Dto: UpdateUserDto):Promise<UserResponse> {
        return this.userService.updateUser(id, Dto);
    }

    //CHANGE PASSWORD
    @Patch(':id/password')
    @UsePipes(new ValidationPipe({whitelist: true, forbidNonWhitelisted: true}))
    changePassword(@Param('id',ParseIntPipe)id:number,@Body() Dto:ChangePasswordDto):Promise<{message:string}>{
        return this.userService.changePassword(id,Dto);
    }

    //DELETE USER
    @Delete(':id')
    removeUser(@Param('id',ParseIntPipe) id:number):Promise<{message:string}>{
        return this.userService.removeUser(id);
    }
}