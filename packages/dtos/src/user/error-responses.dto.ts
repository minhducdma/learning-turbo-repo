import { z } from 'zod';
import {
  zErrorResponse,
  zValidationErrorResponse,
} from '../generated/schemas.gen.js';

// Export schemas for common error responses
export const ErrorResponseSchema = zErrorResponse;
export const ValidationErrorResponseSchema = zValidationErrorResponse;

// Export types
export type ErrorResponse = z.infer<typeof ErrorResponseSchema>;
export type ValidationErrorResponse = z.infer<
  typeof ValidationErrorResponseSchema
>;
