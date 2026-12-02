import {Module} from '@nestjs/common';
import {AuthService} from './auth.service.js';
import {AuthController} from './auth.controller.js';
import {JwtStrategy} from './strategies/jwt.strategy.js';
import {JwtAuthGuard} from './guards/jwt-auth.gaurd.js';
import { JwtModule } from '@nestjs/jwt';
import {PassportModule} from '@nestjs/passport';

@Module({
    imports:[PassportModule,JwtModule.register({
        secret:process.env.JWT_SECRET,
        signOptions:{expiresIn:'1h'},
    }),],
    controllers:[AuthController],
    providers:[AuthService,JwtStrategy,JwtAuthGuard],
    exports:[JwtAuthGuard],

})

export class AuthModule{}
