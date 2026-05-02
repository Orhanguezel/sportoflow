import type { FastifyInstance } from 'fastify';
import { registerAudit } from '@/modules/audit';
import { registerAuth } from '@/modules/auth';
import { registerHealth } from '@/modules/health';
import { registerNotifications } from '@/modules/notifications';
import { registerProfiles } from '@/modules/profiles';
import { registerSiteSettings } from '@/modules/siteSettings';
import { registerStorage } from '@/modules/storage';
import { registerUserRoles } from '@/modules/userRoles';
import { registerActivities } from './modules/activities';
import { registerAds } from './modules/ads';
import { registerConnections } from './modules/connections';
import { registerFit } from './modules/fit';
import { registerGarmin } from './modules/garmin';
import { registerInsights } from './modules/insights';
import { registerSamples } from './modules/samples';
import { registerStrava } from './modules/strava';
import { registerSubscriptions } from './modules/subscriptions';
import { registerWorkouts } from './modules/workouts';

export async function registerAllRoutes(app: FastifyInstance) {
  app.get('/health', async () => ({ status: 'ok', service: 'sportoflow-backend' }));

  await app.register(registerAuth, { prefix: '/v1' });
  await app.register(registerProfiles, { prefix: '/v1' });
  await app.register(registerUserRoles, { prefix: '/v1' });
  await app.register(registerStorage, { prefix: '/v1' });
  await app.register(registerNotifications, { prefix: '/v1' });
  await app.register(registerAudit, { prefix: '/v1' });
  await app.register(registerSiteSettings, { prefix: '/v1' });
  await app.register(registerHealth, { prefix: '/v1' });

  await app.register(registerConnections, { prefix: '/v1' });
  await app.register(registerStrava, { prefix: '/v1' });
  await app.register(registerActivities, { prefix: '/v1' });
  await app.register(registerSamples, { prefix: '/v1' });
  await app.register(registerInsights, { prefix: '/v1' });
  await app.register(registerSubscriptions, { prefix: '/v1' });
  await app.register(registerAds, { prefix: '/v1' });
  await app.register(registerGarmin, { prefix: '/v1' });
  await app.register(registerFit, { prefix: '/v1' });
  await app.register(registerWorkouts, { prefix: '/v1' });
}
