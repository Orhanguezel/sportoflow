import type { FastifyInstance } from 'fastify';
import { disconnectConnection, listConnections } from './controller';

export async function registerConnections(app: FastifyInstance) {
  app.get('/connections', { schema: { tags: ['connections'] } }, listConnections);
  app.delete('/connections/:provider', { schema: { tags: ['connections'] } }, disconnectConnection);
}
