import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { CacheInterceptor } from './interceptors/cache.interceptor';
import { REDIS_SERVICE_TOKEN } from './interfaces/redis.service.interface';
import { RedisService } from './redis.service';

@Global()
@Module({
  imports: [ConfigModule],
  providers: [
    {
      provide: REDIS_SERVICE_TOKEN,
      useClass: RedisService,
    },
    CacheInterceptor,
    {
      provide: APP_INTERCEPTOR,
      useExisting: CacheInterceptor,
    },
  ],
  exports: [REDIS_SERVICE_TOKEN],
})
export class RedisModule {}
