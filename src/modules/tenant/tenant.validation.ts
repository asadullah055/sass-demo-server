import { z } from 'zod';

export const createTenantSchema = z.object({
  name: z.string().min(2).max(80).trim(),
  plan: z.enum(['free', 'pro', 'enterprise']).optional(),
});
