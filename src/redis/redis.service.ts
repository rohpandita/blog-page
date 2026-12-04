import {Injectable,Logger,OnModuleDestroy,} from '@nestjs/common'
import {Redis} from 'ioredis'
import { redisConfig} from '../config/redis.config.js'

@Injectable()
export class RedisService implements OnModuleDestroy{
    private readonly logger = new Logger(RedisService.name);
    private readonly redis:Redis;

    constructor(){
        this.redis=new Redis(redisConfig);

        this.redis.on('connect',()=>{
            this.logger.log('Connected To Redis');

        });

        this.redis.on('error',(err)=>{
            this.logger.error(`Redis Error: ${err.message}`);
        });
    }

    //Store data in Redis
    async set<T>(key:string,value:T,ttl:number=300):Promise<void>{
        await this.redis.set(key,JSON.stringify(value),'EX',ttl);

    }

    //get data from Redis
    async get<T>(key:string):Promise<T|null>{
        const value= await this.redis.get(key);

        if(value===null){return null;}

        return JSON.parse(value) as T;

    }

    //Delete cached data
    async del(key:string):Promise<void>{
        await this.redis.del(key);
    }

    async exists(key:string):Promise<boolean>{
        return (await this.redis.exists(key))===1;
    }
    //close redis connection when NestJs shuts down
    async onModuleDestroy():Promise<void>{
        await this.redis.quit();

    }




}