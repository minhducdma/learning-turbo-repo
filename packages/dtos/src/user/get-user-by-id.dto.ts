import { z } from 'zod';
import {
  zGetUserByIdQueryParams,
  zGetUserByIdResponse,
} from '../generated/schemas.gen.js';

// Export schemas for GET /users/:id endpoint
export const GetUserByIdRequestSchema = zGetUserByIdQueryParams;
export const GetUserByIdResponseSchema = zGetUserByIdResponse;

// Export types
export type GetUserByIdRequest = z.infer<typeof GetUserByIdRequestSchema>;
export type GetUserByIdResponse = z.infer<typeof GetUserByIdResponseSchema>;
