import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { RedisService } from '../redis/redis.service';
import { Request } from 'express';

@Injectable()
export class RevocationGuard implements CanActivate {
  constructor(private readonly redisService: RedisService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request: Request = context.switchToHttp().getRequest();
    const authHeader = request.headers.authorization;

    if (authHeader) {
      const token = authHeader.split(' ')[1];
      const isBlacklisted = await this.redisService.get(`bl_${token}`);
      return !isBlacklisted;
    }

    return true;
  }
}
