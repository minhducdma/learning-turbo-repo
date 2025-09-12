import z, { email } from 'zod';

export const LoginRequestSchema = z.object({
  email: email(),
  password: z.string().min(6).max(100),
});

export const LoginResponseSchema = z.object({
  success: z.boolean(),
  token: z.string(),
  user: z.object({
    id: z.string(),
    username: email(),
    email: email(),
    name: z.string().min(1).max(100),
    roles: z.array(z.string()),
  }),
  error: z.string().optional(),
});

export type LoginRequest = z.infer<typeof LoginRequestSchema>;
export type LoginResponse = z.infer<typeof LoginResponseSchema>;
