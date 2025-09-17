// infrastructures/redis/interceptors/cache.interceptor.ts
import {
  CallHandler,
  ExecutionContext,
  Inject,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { createHash } from 'crypto';
import { Request } from 'express';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { CACHE_KEY_KEY, CACHE_TTL_KEY } from '../decorators/cache.decorator';
import type { IRedisService } from '../interfaces/redis.service.interface';
import { REDIS_SERVICE_TOKEN } from '../interfaces/redis.service.interface';

// Type for authenticated request
interface AuthenticatedRequest extends Request {
  user?: {
    id: string | number;
    [key: string]: unknown;
  };
}

@Injectable()
export class CacheInterceptor implements NestInterceptor {
  private readonly logger = new Logger(CacheInterceptor.name);

  constructor(
    private readonly reflector: Reflector,
    @Inject(REDIS_SERVICE_TOKEN) private readonly redisService: IRedisService,
  ) {}

  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<unknown>> {
    const ttl = this.reflector.get<number>(CACHE_TTL_KEY, context.getHandler());
    const customKey = this.reflector.get<string>(
      CACHE_KEY_KEY,
      context.getHandler(),
    );

    if (!ttl || ttl <= 0) {
      return next.handle();
    }

    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();

    // Use custom key if provided, otherwise generate from request
    const cacheKey = customKey
      ? this.buildCustomKey(customKey, request)
      : this.generateCacheKey(request);

    try {
      // Try to get from cache - use direct Redis without prefix
      const redisClient =
        (this.redisService as any).getClient?.() || this.redisService;
      let cachedData: unknown = null;

      if (typeof redisClient.get === 'function') {
        const cachedString = await redisClient.get(cacheKey);
        if (cachedString) {
          try {
            cachedData = JSON.parse(cachedString);
          } catch {
            cachedData = cachedString;
          }
        }
      } else {
        // Fallback to service method without prefix
        cachedData = await this.redisService.get<unknown>(cacheKey, {
          prefix: '',
        });
      }

      if (cachedData !== null) {
        this.logger.debug(`Cache HIT: ${cacheKey}`);
        return of(cachedData);
      }

      this.logger.debug(`Cache MISS: ${cacheKey}`);

      // Execute method and cache result
      return next.handle().pipe(
        tap((response: unknown) => {
          if (response !== undefined && response !== null) {
            // Fire and forget - store directly without prefix
            if (typeof redisClient.setex === 'function') {
              void redisClient.setex(cacheKey, ttl, JSON.stringify(response));
            } else {
              void this.redisService.set(cacheKey, response, {
                ttl,
                prefix: '',
              });
            }
            this.logger.debug(`Cache SET: ${cacheKey} (TTL: ${ttl}s)`);
          }
        }),
      );
    } catch (error) {
      this.logger.error(`Cache error for key ${cacheKey}:`, error);
      return next.handle(); // Fallback to original method
    }
  }

  private buildCustomKey(
    template: string,
    request: AuthenticatedRequest,
  ): string {
    let key = template;

    // Replace placeholders with actual values
    // ${params.id} -> actual ID from route params
    key = key.replace(/\$\{params\.(\w+)\}/g, (_, paramName: string) => {
      const paramValue = request.params?.[paramName];
      return paramValue ? String(paramValue) : 'undefined';
    });

    // ${query.page} -> actual page from query params
    key = key.replace(/\$\{query\.(\w+)\}/g, (_, queryName: string) => {
      const queryValue = request.query?.[queryName];
      return this.stringifyValue(queryValue) || 'undefined';
    });

    // ${userId} -> user ID from request (if available)
    key = key.replace(/\$\{userId\}/g, () => {
      return request.user?.id ? String(request.user.id) : 'anonymous';
    });

    return key;
  }

  private generateCacheKey(request: AuthenticatedRequest): string {
    const { path, params, query } = request;

    // Extract entity name from path (first segment after leading slash)
    const pathSegments = path.replace(/^\//, '').split('/');
    const entityName = pathSegments[0]; // 'users', 'products', 'orders', etc.

    // Start with entity name
    let key = entityName;

    // Add path segments after entity name
    if (pathSegments.length > 1) {
      const remainingPath = pathSegments.slice(1).join(':');
      key += `:${remainingPath}`;
    }

    // Add params in short format
    if (
      params &&
      typeof params === 'object' &&
      Object.keys(params).length > 0
    ) {
      const paramValues = Object.entries(params)
        .filter(([, v]) => v !== undefined && v !== null)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([, v]) => String(v))
        .join(':');

      if (paramValues) {
        key += `:${paramValues}`;
      }
    }

    // Add query in abbreviated format
    if (query && typeof query === 'object' && Object.keys(query).length > 0) {
      const queryPairs = Object.entries(query)
        .filter(([, v]) => v !== undefined && v !== null && v !== '')
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([k, v]) => {
          const abbrev = this.getParamAbbreviation(k);
          return `${abbrev}${this.stringifyValue(v)}`;
        })
        .join(':');

      if (queryPairs) {
        key += `:${queryPairs}`;
      }
    }

    // Clean key and handle length
    const cleanKey = key.replace(/[^a-zA-Z0-9:_=-]/g, '_');

    // If still too long, create shorter hash-based key but keep entity prefix
    if (cleanKey.length > 100) {
      const hash = createHash('md5')
        .update(cleanKey)
        .digest('hex')
        .substring(0, 8);
      return `${entityName}:${hash}`;
    }

    return cleanKey;
  }

  private getParamAbbreviation(param: string): string {
    const abbreviations: Record<string, string> = {
      page: 'p',
      limit: 'l',
      search: 'q',
      query: 'q',
      category: 'cat',
      status: 'st',
      role: 'r',
      sort: 's',
      order: 'o',
      filter: 'f',
      type: 't',
      id: '', // Don't prefix id values
    };

    return abbreviations[param] || param.substring(0, 2);
  }

  private stringifyValue(value: unknown): string {
    if (value === undefined || value === null) {
      return '';
    }

    if (typeof value === 'string') {
      return value;
    }

    if (typeof value === 'number' || typeof value === 'boolean') {
      return String(value);
    }

    if (Array.isArray(value)) {
      return value.map((item) => this.stringifyValue(item)).join(',');
    }

    if (value && typeof value === 'object') {
      // For nested objects like QueryString.ParsedQs
      try {
        return JSON.stringify(value);
      } catch {
        // Fallback if JSON.stringify fails
        return '[object Object]';
      }
    }

    return String(value);
  }
}
