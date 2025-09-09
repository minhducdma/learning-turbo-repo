import { z } from 'zod';
export const zCreateUserRequest = z.object({
  name: z.string().min(1).max(100).describe('The full name of the user'),
  email: z
    .string()
    .email()
    .max(255)
    .describe('The email address of the user (must be unique)'),
});
export const zUpdateUserRequest = z.object({
  name: z
    .string()
    .min(1)
    .max(100)
    .describe('The full name of the user')
    .optional(),
  email: z
    .string()
    .email()
    .max(255)
    .describe('The email address of the user (must be unique)')
    .optional(),
});
export const zUserResponse = z.object({
  id: z.number().int().describe('The unique identifier of the user').optional(),
  name: z.string().describe('The full name of the user').optional(),
  email: z
    .string()
    .email()
    .describe('The email address of the user')
    .optional(),
  createdAt: z
    .string()
    .datetime({ offset: true })
    .describe('The date and time when the user was created')
    .optional(),
  updatedAt: z
    .string()
    .datetime({ offset: true })
    .describe('The date and time when the user was last updated')
    .optional(),
});
export const zDeleteResponse = z.object({
  message: z
    .string()
    .describe('Confirmation message for successful deletion')
    .optional(),
});
export const zErrorResponse = z.object({
  statusCode: z.number().int().describe('HTTP status code').optional(),
  message: z.string().describe('Error message').optional(),
  error: z.string().describe('Detailed error description').optional(),
  timestamp: z
    .string()
    .datetime({ offset: true })
    .describe('Timestamp when the error occurred')
    .optional(),
  path: z.string().describe('API endpoint that caused the error').optional(),
});
export const zValidationErrorResponse = z.object({
  statusCode: z.number().int().describe('HTTP status code').optional(),
  message: z.string().describe('General validation error message').optional(),
  errors: z
    .array(
      z.object({
        field: z
          .string()
          .describe('The field that failed validation')
          .optional(),
        message: z.string().describe('The validation error message').optional(),
      })
    )
    .describe('Array of specific validation errors')
    .optional(),
  timestamp: z
    .string()
    .datetime({ offset: true })
    .describe('Timestamp when the error occurred')
    .optional(),
  path: z.string().describe('API endpoint that caused the error').optional(),
});
export const zGetHelloResponse = z.string();
export const zGetAllUsersQueryParams = z.object({
  page: z.number().int().gte(1).default(1),
  limit: z.number().int().gte(1).lte(100).default(10),
});
export const zGetAllUsersResponse = z.array(
  z.object({
    id: z
      .number()
      .int()
      .describe('The unique identifier of the user')
      .optional(),
    name: z.string().describe('The full name of the user').optional(),
    email: z
      .string()
      .email()
      .describe('The email address of the user')
      .optional(),
    createdAt: z
      .string()
      .datetime({ offset: true })
      .describe('The date and time when the user was created')
      .optional(),
    updatedAt: z
      .string()
      .datetime({ offset: true })
      .describe('The date and time when the user was last updated')
      .optional(),
  })
);
export const zCreateUserResponse = z.object({
  id: z.number().int().describe('The unique identifier of the user').optional(),
  name: z.string().describe('The full name of the user').optional(),
  email: z
    .string()
    .email()
    .describe('The email address of the user')
    .optional(),
  createdAt: z
    .string()
    .datetime({ offset: true })
    .describe('The date and time when the user was created')
    .optional(),
  updatedAt: z
    .string()
    .datetime({ offset: true })
    .describe('The date and time when the user was last updated')
    .optional(),
});
export const zGetUserByIdQueryParams = z.object({
  id: z.number().int().gte(1),
});
export const zGetUserByIdResponse = z.object({
  id: z.number().int().describe('The unique identifier of the user').optional(),
  name: z.string().describe('The full name of the user').optional(),
  email: z
    .string()
    .email()
    .describe('The email address of the user')
    .optional(),
  createdAt: z
    .string()
    .datetime({ offset: true })
    .describe('The date and time when the user was created')
    .optional(),
  updatedAt: z
    .string()
    .datetime({ offset: true })
    .describe('The date and time when the user was last updated')
    .optional(),
});
export const zUpdateUserQueryParams = z.object({ id: z.number().int().gte(1) });
export const zUpdateUserResponse = z.object({
  id: z.number().int().describe('The unique identifier of the user').optional(),
  name: z.string().describe('The full name of the user').optional(),
  email: z
    .string()
    .email()
    .describe('The email address of the user')
    .optional(),
  createdAt: z
    .string()
    .datetime({ offset: true })
    .describe('The date and time when the user was created')
    .optional(),
  updatedAt: z
    .string()
    .datetime({ offset: true })
    .describe('The date and time when the user was last updated')
    .optional(),
});
export const zDeleteUserQueryParams = z.object({ id: z.number().int().gte(1) });
export const zDeleteUserResponse = z.object({
  message: z
    .string()
    .describe('Confirmation message for successful deletion')
    .optional(),
});
