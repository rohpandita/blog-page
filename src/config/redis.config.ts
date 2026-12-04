export const redisConfig={
    name:process.env.REDIS_MASTER_NAME!,
    sentinels:[
        {host:process.env.REDIS_SENTINEL_1_HOST!,
        port:Number(process.env.REDIS_SENTINEL_1_PORT),
        },
        {host:process.env.REDIS_SENTINEL_2_HOST!,
        port:Number(process.env.REDIS_SENTINEL_2_PORT),
        },
        {host:process.env.REDIS_SENTINEL_3_HOST!,
        port:Number(process.env.REDIS_SENTINEL_3_PORT),
        }
    ],
    role: 'master' as const,

};