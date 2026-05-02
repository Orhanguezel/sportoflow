import type { FastifyInstance } from 'fastify';
import { getActivity, listActivities } from './controller';

export async function registerActivities(app: FastifyInstance) {
  app.get('/activities', { schema: { tags: ['activities'] } }, listActivities);
  app.get('/activities/:id', { schema: { tags: ['activities'] } }, getActivity);
}
