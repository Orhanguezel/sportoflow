import type { StravaWebhookEvent } from './schema';

export async function repoQueueStravaSync(event: StravaWebhookEvent) {
  return { queued: true, objectId: event.object_id };
}

export async function repoBuildAuthorizeUrl() {
  return { url: '/v1/auth/strava/authorize/phase0' };
}
