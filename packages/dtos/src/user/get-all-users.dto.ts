import { z } from 'zod';
import {
  zGetAllUsersQueryParams,
  zGetAllUsersResponse,
} from '../generated/schemas.gen';

// Export schemas for GET /users endpoint
export const GetAllUsersRequestSchema = zGetAllUsersQueryParams;
export const GetAllUsersResponseSchema = zGetAllUsersResponse;

// Export types
export type GetAllUsersRequest = z.infer<typeof GetAllUsersRequestSchema>;
export type GetAllUsersResponse = z.infer<typeof GetAllUsersResponseSchema>;
