import {InjectDataSource} from '@nestjs/typeorm';
import {DataSource} from 'typeorm';
import {Injectable,NotFoundException,ConflictException} from '@nestjs/common';
import {Tag} from './tag.entity.js';
import {CreateTagDto} from './dto/create-tag.dto.js';
import {UpdateTagDto} from './dto/update-tag.dto.js';

@Injectable()
export class TagService {
    constructor(
        @InjectDataSource('primary') private primaryDataSource: DataSource,
        @InjectDataSource('replica') private replicaDataSource: DataSource,
    ) {}

    //CREATE TAG
    async createTag(Dto: CreateTagDto): Promise<Tag> {
        const tagRepository = this.primaryDataSource.getRepository(Tag);
        const existingTag = await tagRepository.findOne({where: {name: Dto.name}});
        if(existingTag){
            throw new ConflictException('Tag with this name already exists');
        }

        return await tagRepository.save(Dto);


    }
    // READ ALL
    async findAll(): Promise<Tag[]>{
        return await this.replicaDataSource.getRepository(Tag).find();
    }

    //READ ONE
    async findOne(id: number): Promise<Tag> {
        const tag = await this.replicaDataSource.getRepository(Tag).findOneBy({id});
        if(!tag){
            throw new NotFoundException('Tag not found');
        }
        return tag;
    }

    //UPDATE
    async update(id:number, Dto: UpdateTagDto): Promise<Tag> {
        const tagRepository = this.primaryDataSource.getRepository(Tag);
        const tag = await tagRepository.findOneBy({id});

        if(!tag){
            throw new NotFoundException('Tag not found');
        }

        if(Dto.name && Dto.name !== tag.name){
            const existingTag = await tagRepository.findOneBy({name: Dto.name});
            if(existingTag){
                throw new ConflictException('Tag with this name already exists');
            }
        }

        await tagRepository.update(id, Dto);
        return tagRepository.findOneByOrFail({id});
    }

    //DELETE
    async remove(id:number): Promise<{message: string}>{
        const tagRepository = this.primaryDataSource.getRepository(Tag);
        const tag = await tagRepository.findOneBy({id});
        if(!tag){
            throw new NotFoundException('Tag not found');
        }

        await tagRepository.delete(id);

        return {message: 'Tag deleted successfully'};
    }
 

}