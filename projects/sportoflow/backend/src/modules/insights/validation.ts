import { z } from 'zod';

export const insightQuery = z.object({
  locale: z.enum(['tr', 'en']).default('tr'),
});
