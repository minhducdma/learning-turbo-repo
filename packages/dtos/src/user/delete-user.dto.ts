import { z } from 'zod';
import {
  zDeleteUserQueryParams,
  zDeleteUserResponse,
} from '../generated/schemas.gen.js';

// Export schemas for DELETE /users/:id endpoint
export const DeleteUserParamsSchema = zDeleteUserQueryParams;
export const DeleteUserResponseSchema = zDeleteUserResponse;

// Export types
export type DeleteUserParams = z.infer<typeof DeleteUserParamsSchema>;
export type DeleteUserResponse = z.infer<typeof DeleteUserResponseSchema>;
