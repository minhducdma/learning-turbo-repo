import { z } from 'zod';
import {
  zCreateUserRequest,
  zCreateUserResponse,
} from '../generated/schemas.gen.js';

// Export schemas for POST /users endpoint
export const CreateUserRequestSchema = zCreateUserRequest;
export const CreateUserResponseSchema = zCreateUserResponse;

// Export types
export type CreateUserRequest = z.infer<typeof CreateUserRequestSchema>;
export type CreateUserResponse = z.infer<typeof CreateUserResponseSchema>;
