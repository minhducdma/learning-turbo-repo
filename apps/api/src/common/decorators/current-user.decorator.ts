import {
  createParamDecorator,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';

export interface CurrentUser {
  id: number;
  email: string;
  name?: string;
  role?: string;
}

function getUserFromRequest(ctx: ExecutionContext): CurrentUser | undefined {
  const request = ctx.switchToHttp().getRequest<{ user?: CurrentUser }>();
  return request.user;
}

/**
 * Decorator to get current authenticated user from request
 * @param data Optional field name to extract specific property
 */
export const User = createParamDecorator(
  (
    data: keyof CurrentUser | undefined,
    ctx: ExecutionContext,
  ): CurrentUser | string | number => {
    const user = getUserFromRequest(ctx);

    if (!user) {
      throw new UnauthorizedException('User not found in request');
    }

    // If specific field requested, return that field
    if (data) {
      const value = user[data];
      if (value === undefined) {
        throw new UnauthorizedException(`User property '${data}' not found`);
      }
      return value;
    }

    // Return entire user object
    return user;
  },
);

// Alternative: More specific decorators with proper typing
export const UserId = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): number => {
    const user = getUserFromRequest(ctx);

    if (!user?.id) {
      throw new UnauthorizedException('User ID not found');
    }

    return user.id;
  },
);

export const UserEmail = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): string => {
    const user = getUserFromRequest(ctx);

    if (!user?.email) {
      throw new UnauthorizedException('User email not found');
    }

    return user.email;
  },
);

export const UserRole = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): string => {
    const user = getUserFromRequest(ctx);

    if (!user?.role) {
      throw new UnauthorizedException('User role not found');
    }

    return user.role;
  },
);
