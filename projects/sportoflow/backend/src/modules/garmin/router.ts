import type { FastifyInstance } from 'fastify';

export async function registerGarmin(app: FastifyInstance) {
  app.get('/garmin/status', { schema: { tags: ['garmin'] } }, async () => ({
    status: 'phase2_placeholder',
  }));
}
