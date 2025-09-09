import { z } from 'zod';
import {
  zUpdateUserQueryParams,
  zUpdateUserRequest,
  zUpdateUserResponse,
} from '../generated/schemas.gen.js';

// Export schemas for PUT/PATCH /users/:id endpoint
export const UpdateUserBodySchema = zUpdateUserRequest;
export const UpdateUserParamsSchema = zUpdateUserQueryParams;
export const UpdateUserResponseSchema = zUpdateUserResponse;

// Export types
export type UpdateUserBody = z.infer<typeof UpdateUserBodySchema>;
export type UpdateUserParams = z.infer<typeof UpdateUserParamsSchema>;
export type UpdateUserResponse = z.infer<typeof UpdateUserResponseSchema>;
