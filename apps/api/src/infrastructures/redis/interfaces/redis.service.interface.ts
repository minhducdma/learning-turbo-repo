import Redis from 'ioredis';
export const REDIS_SERVICE_TOKEN = 'IRedisService';

export interface CacheOptions {
  ttl?: number; // Time to live in seconds
  prefix?: string; // Key prefix for namespacing
}

export interface IRedisService {
  onModuleInit(): void;

  onModuleDestroy(): void;

  getClient(): Redis;

  get<T>(key: string, options?: CacheOptions): Promise<T | null>;

  set<T>(key: string, value: T, options?: CacheOptions): Promise<boolean>;

  delete(key: string, options?: CacheOptions): Promise<boolean>;

  getOrSet<T>(
    key: string,
    fallbackFn: () => Promise<T>,
    options?: CacheOptions,
  ): Promise<T>;

  deleteByPattern(pattern: string, options?: CacheOptions): Promise<number>;

  exists(key: string, options?: CacheOptions): Promise<boolean>;

  getTTL(key: string, options?: CacheOptions): Promise<number>;

  flushAll(): Promise<boolean>;
}
