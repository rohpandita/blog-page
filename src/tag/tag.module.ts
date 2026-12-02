import {Module} from '@nestjs/common';
import {TagService} from './tag.service.js';
import {TagController} from './tag.controller.js';
import { Tag } from './tag.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
    imports: [TypeOrmModule.forFeature([Tag])],
    controllers: [TagController],
    providers: [TagService],

})
export class TagModule {}