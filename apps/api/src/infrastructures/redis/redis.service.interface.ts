import Redis from 'ioredis';
export const REDIS_SERVICE_TOKEN = 'IRedisService';
export interface IRedisService {
  onModuleInit(): void;

  onModuleDestroy(): void;

  getClient(): Redis;
}
