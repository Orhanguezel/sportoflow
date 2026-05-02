import type { FastifyInstance } from 'fastify';

export async function registerFit(app: FastifyInstance) {
  app.get('/fit/status', { schema: { tags: ['fit'] } }, async () => ({
    status: 'phase2_placeholder',
  }));
}
