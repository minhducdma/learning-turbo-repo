// infrastructures/redis/decorators/cache.decorator.ts
import { SetMetadata } from '@nestjs/common';

export const CACHE_TTL_KEY = 'cache_ttl';
export const CACHE_KEY_KEY = 'cache_key';

export interface CacheConfig {
  ttl: number;
  key?: string; // Optional - if not provided, auto-generate
}

/**
 * Cache decorator with optional custom key
 * @param ttl Time to live in seconds (required)
 * @param key Optional custom cache key template
 */
export function Cacheable(ttl: number = 60, key?: string) {
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor,
  ) {
    SetMetadata(CACHE_TTL_KEY, ttl)(target, propertyKey, descriptor);
    if (key) {
      SetMetadata(CACHE_KEY_KEY, key)(target, propertyKey, descriptor);
    }
  };
}
