import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import {primaryConfig, replicaConfig} from './config/database.config.js';
import {TypeOrmModule} from '@nestjs/typeorm';
import { UserModule } from './users/user.module.js';
import { TagModule } from './tag/tag.module.js';
import { AuthModule } from './auth/auth.module.js';
import { ArticleModule } from './articles/articles.module.js';
import { CommentsModule } from './comments/comments.module.js';
import { FavouriteModule } from './favourites/favourites.module.js';
import { ConfigModule } from '@nestjs/config';
import { RedisModule } from './redis/redis.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com
    ObserveModule.forRoot({
      appKey: 'YOUR_APP_KEY',
      appSecret: 'YOUR_APP_SECRET',
      serviceId: 'blog-page',
    }),
    TypeOrmModule.forRoot({ ...primaryConfig.options, name: 'primary' }),
    TypeOrmModule.forRoot({ ...replicaConfig.options, name: 'replica' }),
    UserModule,
    TagModule,
    AuthModule,
    ArticleModule,
    CommentsModule,
    FavouriteModule,
    ConfigModule.forRoot({isGlobal:true}),
    RedisModule,

  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
