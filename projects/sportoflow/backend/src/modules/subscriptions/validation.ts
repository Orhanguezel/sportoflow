import { z } from 'zod';

export const receiptBody = z.object({
  store: z.enum(['apple', 'google', 'stripe']),
  receipt: z.string().min(1),
});
