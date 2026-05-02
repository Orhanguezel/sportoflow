import { z } from 'zod';

export const adImpressionBody = z.object({
  productSku: z.string().min(1),
  context: z.enum(['weekly_summary', 'workout_advice', 'profile_banner']),
});
