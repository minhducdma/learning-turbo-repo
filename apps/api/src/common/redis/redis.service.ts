import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private redisClient: Redis;

  constructor(private readonly configService: ConfigService) {}

  onModuleInit() {
    const redisUri = this.configService.get<string>('REDIS_URI');
    if (!redisUri) {
      throw new Error(
        'REDIS_URI is not defined in configuration for API service.',
      );
    }
    this.redisClient = new Redis(redisUri);

    this.redisClient.on('connect', () => {
      console.log('Connected to Redis for API service');
    });

    this.redisClient.on('error', (err) => {
      console.error('Redis error in API service:', err);
    });
  }

  onModuleDestroy() {
    this.redisClient.disconnect();
  }

  getClient(): Redis {
    return this.redisClient;
  }
}
