import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { RedisModule } from '../redis/redis.module';
import {
  REDIS_SERVICE_TOKEN,
  type IRedisService,
} from '../redis/redis.service.interface';
import { RedisThrottlerStorageService } from './redis-throttler-storage.service';

@Module({
  imports: [
    ThrottlerModule.forRootAsync({
      imports: [RedisModule, ConfigModule],
      inject: [ConfigService, REDIS_SERVICE_TOKEN],
      useFactory: (config: ConfigService, redisService: IRedisService) => ({
        throttlers: [
          {
            name: 'short',
            ttl: 1000, // 1 second
            limit: 5,
            blockDuration: 3000, // 3 seconds
          },
          {
            name: 'medium',
            ttl: 60000, // 1 minute
            limit: 50,
            blockDuration: 60000, // 1 minute
          },
          {
            name: 'long',
            ttl: 3600000, // 1 hour
            limit: 1000,
            blockDuration: 3600000, // 1 hour
          },
        ],
        storage: new RedisThrottlerStorageService(redisService),
        errorMessage: 'Too many requests. Please try again later.',
      }),
    }),
  ],
  providers: [RedisThrottlerStorageService],
  exports: [ThrottlerModule, RedisThrottlerStorageService],
})
export class ThrottlerConfigModule {}
