import { Inject, Injectable, Logger } from '@nestjs/common';
import { ThrottlerStorage } from '@nestjs/throttler';
import {
  REDIS_SERVICE_TOKEN,
  type IRedisService,
} from '../redis/interfaces/redis.service.interface';

/**
 * Custom Redis storage for NestJS Throttler
 * Provides distributed rate limiting across multiple instances
 */
@Injectable()
export class RedisThrottlerStorageService implements ThrottlerStorage {
  private readonly logger = new Logger(RedisThrottlerStorageService.name);

  constructor(
    @Inject(REDIS_SERVICE_TOKEN) private readonly redisService: IRedisService,
  ) {}

  /**
   * Increment throttle counter for a given key
   * @param key - Unique identifier for the throttle (usually IP + route)
   * @param ttl - Time to live in milliseconds
   * @param limit - Maximum number of requests allowed
   * @param blockDuration - Duration to block in milliseconds when limit exceeded
   * @param throttlerName - Name of the throttler (for logging)
   */
  async increment(
    key: string,
    ttl: number,
    limit: number,
    blockDuration: number,
    throttlerName: string,
  ): Promise<{
    totalHits: number;
    timeToExpire: number;
    isBlocked: boolean;
    timeToBlockExpire: number;
  }> {
    const blockKey = `${key}:blocked`;
    const prefixedKey = `throttler:${key}`;

    try {
      // Check if IP/key is currently blocked
      const blockInfo = await this.checkBlockStatus(blockKey);
      if (blockInfo.isBlocked) {
        this.logger.debug(
          `Request blocked for key: ${key} [${throttlerName}] - ${blockInfo.timeToBlockExpire}ms remaining`,
        );

        return {
          totalHits: limit + 1,
          timeToExpire: ttl,
          isBlocked: true,
          timeToBlockExpire: blockInfo.timeToBlockExpire,
        };
      }

      // Increment counter and get TTL atomically
      const [currentCount, currentTtl] = await this.incrementCounter(
        prefixedKey,
        ttl,
      );

      const timeToExpire = currentTtl > 0 ? currentTtl * 1000 : ttl;
      const isBlocked = currentCount > limit;
      let timeToBlockExpire = 0;

      // Handle blocking logic
      if (isBlocked && blockDuration > 0) {
        timeToBlockExpire = await this.setBlock(blockKey, blockDuration);

        this.logger.warn(
          `Key blocked: ${key} [${throttlerName}] - ${currentCount}/${limit} requests, blocked for ${blockDuration}ms`,
        );
      } else {
        this.logger.debug(
          `Throttler [${throttlerName}] - Key: ${key}, Hits: ${currentCount}/${limit}, TTL: ${timeToExpire}ms`,
        );
      }

      return {
        totalHits: currentCount,
        timeToExpire,
        isBlocked,
        timeToBlockExpire,
      };
    } catch (error) {
      this.logger.error(
        `Redis throttler storage error for key ${key} [${throttlerName}]:`,
        error.stack,
      );

      // Fail open strategy - allow request to proceed
      return {
        totalHits: 0,
        timeToExpire: 0,
        isBlocked: false,
        timeToBlockExpire: 0,
      };
    }
  }

  /**
   * Check if a key is currently blocked
   */
  private async checkBlockStatus(blockKey: string): Promise<{
    isBlocked: boolean;
    timeToBlockExpire: number;
  }> {
    const redis = this.redisService.getClient();

    const pipeline = redis.pipeline();
    pipeline.exists(blockKey);
    pipeline.ttl(blockKey);

    const results = await pipeline.exec();
    const exists = results?.[0][1] as number;
    const ttl = results?.[1][1] as number;

    return {
      isBlocked: exists === 1,
      timeToBlockExpire: ttl > 0 ? ttl * 1000 : 0,
    };
  }

  /**
   * Increment counter and return current count with TTL
   */
  private async incrementCounter(
    key: string,
    ttl: number,
  ): Promise<[number, number]> {
    const redis = this.redisService.getClient();

    const pipeline = redis.pipeline();
    pipeline.incr(key);
    pipeline.ttl(key);

    const results = await pipeline.exec();

    if (!results || results.some(([err]) => err)) {
      throw new Error('Redis pipeline execution failed');
    }

    const currentCount = results[0][1] as number;
    const currentTtl = results[1][1] as number;

    // Set expiration for new keys
    if (currentCount === 1) {
      await redis.expire(key, Math.ceil(ttl / 1000));
    }

    return [currentCount, currentTtl];
  }

  /**
   * Set block for a key and return block duration
   */
  private async setBlock(
    blockKey: string,
    blockDuration: number,
  ): Promise<number> {
    const redis = this.redisService.getClient();
    const blockTtlSeconds = Math.ceil(blockDuration / 1000);

    await redis.setex(blockKey, blockTtlSeconds, '1');
    return blockDuration;
  }

  /**
   * Reset throttle data for a specific key
   * Useful for testing or admin operations
   */
  async reset(key: string): Promise<void> {
    const redis = this.redisService.getClient();
    const prefixedKey = `throttler:${key}`;
    const blockKey = `${key}:blocked`;

    try {
      const pipeline = redis.pipeline();
      pipeline.del(prefixedKey);
      pipeline.del(blockKey);

      await pipeline.exec();
      this.logger.debug(`Throttler data reset for key: ${key}`);
    } catch (error) {
      this.logger.error(`Failed to reset throttler key ${key}:`, error);
    }
  }

  /**
   * Get current throttle status for a key (for monitoring)
   */
  async getStatus(key: string): Promise<{
    hits: number;
    ttl: number;
    isBlocked: boolean;
    blockTtl: number;
  }> {
    const redis = this.redisService.getClient();
    const prefixedKey = `throttler:${key}`;
    const blockKey = `${key}:blocked`;

    try {
      const pipeline = redis.pipeline();
      pipeline.get(prefixedKey);
      pipeline.ttl(prefixedKey);
      pipeline.exists(blockKey);
      pipeline.ttl(blockKey);

      const results = await pipeline.exec();
      if (!results) {
        this.logger.error(
          `Failed to get status for key ${key}: pipeline returned null`,
        );
        return { hits: 0, ttl: 0, isBlocked: false, blockTtl: 0 };
      }
      const hits = parseInt((results[0][1] as string) || '0', 10);
      const ttl = results[1][1] as number;
      const isBlocked = (results[2][1] as number) === 1;
      const blockTtl = results[3][1] as number;

      return {
        hits,
        ttl: ttl > 0 ? ttl * 1000 : 0,
        isBlocked,
        blockTtl: blockTtl > 0 ? blockTtl * 1000 : 0,
      };
    } catch (error) {
      this.logger.error(`Failed to get status for key ${key}:`, error);
      return { hits: 0, ttl: 0, isBlocked: false, blockTtl: 0 };
    }
  }

  /**
   * Clean up expired throttle keys (optional maintenance)
   * Run this periodically if needed
   */
  async cleanup(): Promise<void> {
    const redis = this.redisService.getClient();

    try {
      // This is a simple cleanup - in production you might want more sophisticated logic
      const keys = await redis.keys('throttler:*');
      const expiredKeys: string[] = [];

      for (const key of keys) {
        const ttl = await redis.ttl(key);
        if (ttl === -1) {
          // No expiration set
          expiredKeys.push(key);
        }
      }

      if (expiredKeys.length > 0) {
        await redis.del(...expiredKeys);
        this.logger.debug(
          `Cleaned up ${expiredKeys.length} expired throttler keys`,
        );
      }
    } catch (error) {
      this.logger.error('Failed to cleanup expired throttler keys:', error);
    }
  }
}
