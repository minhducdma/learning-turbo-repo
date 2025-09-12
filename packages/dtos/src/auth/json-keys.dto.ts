import { z } from 'zod';

export const JsonWebKeySchema = z.object({
  kty: z.string(),
  n: z.string(),
  e: z.string(),
  alg: z.string(),
  kid: z.string(),
  use: z.string(),
});

export const JsonWebKeySetSchema = z.object({
  keys: z.array(JsonWebKeySchema),
});

export type JsonWebKey = z.infer<typeof JsonWebKeySchema>;
export type JsonWebKeySet = z.infer<typeof JsonWebKeySetSchema>;
