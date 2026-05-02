import { z } from 'zod';

export const activityListQuery = z.object({
  from: z.string().optional(),
  to: z.string().optional(),
  sport: z.string().optional(),
});

export const activityParams = z.object({
  id: z.string().min(1),
});
