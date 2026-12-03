import {Module} from '@nestjs/common';
import { FavouriteController } from './favourites.controller.js';
import { FavouriteService } from './favourites.service.js';

@Module({
    controllers:[FavouriteController],
    providers:[FavouriteService]
})
export class FavouriteModule{}