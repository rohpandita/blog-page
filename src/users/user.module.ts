import {Module} from '@nestjs/common';
import {UserService} from './user.service.js';
import {UserController} from './user.controller.js';

// Repositories come from the named 'primary'/'replica' DataSources inside UserService,
// so TypeOrmModule.forFeature() (which needs a default connection) isn't used here.
@Module({
    controllers: [UserController],
    providers: [UserService],
})
export class UserModule {}
