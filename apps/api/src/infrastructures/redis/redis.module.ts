import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { RedisService } from './redis.service';
import { REDIS_SERVICE_TOKEN } from './redis.service.interface';

@Global()
@Module({
  imports: [ConfigModule],
  providers: [
    {
      provide: REDIS_SERVICE_TOKEN,
      useClass: RedisService,
    },
  ],
  exports: [REDIS_SERVICE_TOKEN],
})
export class RedisModule {}
