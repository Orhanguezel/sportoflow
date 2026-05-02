import type { FastifyInstance } from 'fastify';
import { listSamples } from './controller';

export async function registerSamples(app: FastifyInstance) {
  app.get('/activities/:activityId/samples', { schema: { tags: ['samples'] } }, listSamples);
}
