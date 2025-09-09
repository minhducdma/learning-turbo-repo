import { z } from 'zod';
import { zGetHelloResponse } from '../generated/schemas.gen.js';

// Export schemas for GET /hello endpoint
export const GetHelloResponseSchema = zGetHelloResponse;

// Export types
export type GetHelloResponse = z.infer<typeof GetHelloResponseSchema>;
