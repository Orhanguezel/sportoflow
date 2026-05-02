import type { FastifyInstance } from 'fastify';
import { getDailyAdvice, getWeeklyInsight } from './controller';

export async function registerInsights(app: FastifyInstance) {
  app.get('/insights/weekly', { schema: { tags: ['insights'] } }, getWeeklyInsight);
  app.get('/insights/daily', { schema: { tags: ['insights'] } }, getDailyAdvice);
}
