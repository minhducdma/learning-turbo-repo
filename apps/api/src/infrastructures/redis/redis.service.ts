import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

export interface CacheOptions {
  ttl?: number; // Time to live in seconds
  prefix?: string; // Key prefix for namespacing
}

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(RedisService.name);
  private redisClient: Redis;
  private readonly defaultTTL: number = 300; // 5 minutes default
  private readonly keyPrefix: string = 'api_cache';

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
      this.logger.log('Connected to Redis for API service');
    });

    this.redisClient.on('error', (err) => {
      this.logger.error('Redis error in API service:', err);
    });
  }

  onModuleDestroy() {
    this.redisClient.disconnect();
  }

  getClient(): Redis {
    return this.redisClient;
  }

  // Build cache key với prefix và namespace
  private buildKey(key: string, prefix?: string): string {
    const finalPrefix = prefix || this.keyPrefix;
    return `${finalPrefix}:${key}`;
  }

  // Get cached data
  async get<T>(key: string, options?: CacheOptions): Promise<T | null> {
    try {
      const cacheKey = this.buildKey(key, options?.prefix);
      const cached = await this.redisClient.get(cacheKey);

      if (cached) {
        this.logger.debug(`Cache HIT for key: ${cacheKey}`);
        return JSON.parse(cached) as T;
      }

      this.logger.debug(`Cache MISS for key: ${cacheKey}`);
      return null;
    } catch (error) {
      this.logger.error(`Error getting cache for key ${key}:`, error);
      return null; // Graceful degradation
    }
  }

  // Set cache data
  async set<T>(
    key: string,
    value: T,
    options?: CacheOptions,
  ): Promise<boolean> {
    try {
      const cacheKey = this.buildKey(key, options?.prefix);
      const ttl = options?.ttl || this.defaultTTL;

      await this.redisClient.setex(cacheKey, ttl, JSON.stringify(value));

      this.logger.debug(`Cache SET for key: ${cacheKey}, TTL: ${ttl}s`);
      return true;
    } catch (error) {
      this.logger.error(`Error setting cache for key ${key}:`, error);
      return false;
    }
  }

  // Delete cached data
  async delete(key: string, options?: CacheOptions): Promise<boolean> {
    try {
      const cacheKey = this.buildKey(key, options?.prefix);
      const result = await this.redisClient.del(cacheKey);

      this.logger.debug(
        `Cache DELETE for key: ${cacheKey}, deleted: ${result}`,
      );
      return result > 0;
    } catch (error) {
      this.logger.error(`Error deleting cache for key ${key}:`, error);
      return false;
    }
  }

  // Get or set pattern - useful cho API caching
  async getOrSet<T>(
    key: string,
    fallbackFn: () => Promise<T>,
    options?: CacheOptions,
  ): Promise<T> {
    // Try to get from cache first
    const cached = await this.get<T>(key, options);
    if (cached !== null) {
      return cached;
    }

    // If not in cache, execute fallback function
    const result = await fallbackFn();

    // Store result in cache for next time
    await this.set(key, result, options);

    return result;
  }

  // Delete multiple keys by pattern
  async deleteByPattern(
    pattern: string,
    options?: CacheOptions,
  ): Promise<number> {
    try {
      const searchPattern = this.buildKey(pattern, options?.prefix);
      const keys = await this.redisClient.keys(searchPattern);

      if (keys.length === 0) {
        return 0;
      }

      const result = await this.redisClient.del(...keys);
      this.logger.debug(
        `Cache DELETE by pattern: ${searchPattern}, deleted: ${result} keys`,
      );
      return result;
    } catch (error) {
      this.logger.error(`Error deleting cache by pattern ${pattern}:`, error);
      return 0;
    }
  }

  // Check if key exists
  async exists(key: string, options?: CacheOptions): Promise<boolean> {
    try {
      const cacheKey = this.buildKey(key, options?.prefix);
      const result = await this.redisClient.exists(cacheKey);
      return result === 1;
    } catch (error) {
      this.logger.error(
        `Error checking cache existence for key ${key}:`,
        error,
      );
      return false;
    }
  }

  // Get TTL of a key
  async getTTL(key: string, options?: CacheOptions): Promise<number> {
    try {
      const cacheKey = this.buildKey(key, options?.prefix);
      return await this.redisClient.ttl(cacheKey);
    } catch (error) {
      this.logger.error(`Error getting TTL for key ${key}:`, error);
      return -1;
    }
  }

  // Flush all cache (use with caution)
  async flushAll(): Promise<boolean> {
    try {
      await this.redisClient.flushall();
      this.logger.warn('All Redis cache has been flushed');
      return true;
    } catch (error) {
      this.logger.error('Error flushing all cache:', error);
      return false;
    }
  }
}
