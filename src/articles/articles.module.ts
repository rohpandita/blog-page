import {Module} from '@nestjs/common';
import {ArticleService} from './articles.service.js';
import {ArticleController} from './articles.controller.js';

@Module({
    imports: [],
    controllers: [ArticleController],
    providers: [ArticleService],
})
export class ArticleModule {}