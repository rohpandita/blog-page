import {Module} from '@nestjs/common';
import {TagService} from './tag.service.js';
import {TagController} from './tag.controller.js';

// Repositories come from the named 'primary'/'replica' DataSources inside TagService,
// so TypeOrmModule.forFeature() (which needs a default connection) isn't used here.
@Module({
    controllers: [TagController],
    providers: [TagService],
})
export class TagModule {}
