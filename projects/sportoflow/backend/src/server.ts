import Fastify from 'fastify';
import { registerAllRoutes } from './routes';

export function buildServer() {
  const app = Fastify({
    logger: {
      level: process.env.LOG_LEVEL || 'info',
    },
  });

  app.register(registerAllRoutes);
  return app;
}

if (import.meta.main) {
  const app = buildServer();
  const port = Number(process.env.PORT || 4080);
  const host = process.env.HOST || '0.0.0.0';

  await app.listen({ port, host });
}
