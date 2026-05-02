import { z } from 'zod';

export const samplesParams = z.object({
  activityId: z.string().min(1),
});
