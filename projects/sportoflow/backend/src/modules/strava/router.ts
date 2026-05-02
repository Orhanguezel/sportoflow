import type { FastifyInstance } from 'fastify';
import { getStravaAuthorizeUrl, handleStravaWebhook, verifyStravaWebhook } from './controller';

export async function registerStrava(app: FastifyInstance) {
  app.get('/auth/strava/authorize', { schema: { tags: ['strava'] } }, getStravaAuthorizeUrl);
  app.get('/webhooks/strava', { schema: { tags: ['strava'] } }, verifyStravaWebhook);
  app.post('/webhooks/strava', { schema: { tags: ['strava'] } }, handleStravaWebhook);
}
