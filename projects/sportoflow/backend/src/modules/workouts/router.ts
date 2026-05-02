import type { FastifyInstance } from 'fastify';

export async function registerWorkouts(app: FastifyInstance) {
  app.get('/workouts/status', { schema: { tags: ['workouts'] } }, async () => ({
    status: 'phase2_placeholder',
  }));
}
