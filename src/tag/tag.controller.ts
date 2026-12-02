import {Controller, Get, Post, Body, Patch, Param, Delete,ParseIntPipe,UsePipes,ValidationPipe,UseGuards} from '@nestjs/common';
import {JwtAuthGuard} from '../auth/guards/jwt-auth.gaurd.js';
import {TagService} from './tag.service.js';
import {CreateTagDto} from './dto/create-tag.dto.js';
import {UpdateTagDto} from './dto/update-tag.dto.js';
import {Tag} from './tag.entity.js';

@Controller('tags')
export class TagController {
    constructor(private readonly tagService: TagService) {}

    @Post()
    @UseGuards(JwtAuthGuard)
    @UsePipes(new ValidationPipe({whitelist: true, forbidNonWhitelisted: true}))
    create(@Body() Dto: CreateTagDto):Promise<Tag> {
        return this.tagService.createTag(Dto);
    }

    @Get()
    findAll():Promise<Tag[]> {
        return this.tagService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number):Promise<Tag> {
        return this.tagService.findOne(id);
    }

    @Patch(':id')
    @UseGuards(JwtAuthGuard)
    @UsePipes(new ValidationPipe({whitelist: true, forbidNonWhitelisted: true}))
    update(@Param('id', ParseIntPipe) id: number, @Body() Dto: UpdateTagDto):Promise<Tag> {
        return this.tagService.update(id, Dto);
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard)
    remove(@Param('id', ParseIntPipe) id: number):Promise<{message: string}> {
        return this.tagService.remove(id);
    }
}