import { z } from 'zod';

export const providerParams = z.object({
  provider: z.enum(['strava', 'garmin', 'apple', 'google']),
});

export const connectionCallbackBody = z.object({
  code: z.string().min(1),
  state: z.string().min(1).optional(),
});
