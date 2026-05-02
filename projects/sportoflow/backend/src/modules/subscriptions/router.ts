import type { FastifyInstance } from 'fastify';
import { getSubscription, verifyReceipt } from './controller';

export async function registerSubscriptions(app: FastifyInstance) {
  app.get('/subscriptions/me', { schema: { tags: ['subscriptions'] } }, getSubscription);
  app.post('/subscriptions/verify-receipt', { schema: { tags: ['subscriptions'] } }, verifyReceipt);
}
