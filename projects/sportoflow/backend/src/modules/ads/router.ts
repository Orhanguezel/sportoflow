import type { FastifyInstance } from 'fastify';
import { listAds, trackAdImpression } from './controller';

export async function registerAds(app: FastifyInstance) {
  app.get('/ads', { schema: { tags: ['ads'] } }, listAds);
  app.post('/ads/impressions', { schema: { tags: ['ads'] } }, trackAdImpression);
}
