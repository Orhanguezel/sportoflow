import type { FastifyReply, FastifyRequest } from 'fastify';
import { repoBuildAuthorizeUrl, repoQueueStravaSync } from './repository';
import { stravaWebhookBody, stravaWebhookQuery } from './validation';

export async function getStravaAuthorizeUrl(_req: FastifyRequest, reply: FastifyReply) {
  return reply.send(await repoBuildAuthorizeUrl());
}

export async function verifyStravaWebhook(req: FastifyRequest, reply: FastifyReply) {
  const query = stravaWebhookQuery.parse(req.query);
  return reply.send({ 'hub.challenge': query['hub.challenge'] });
}

export async function handleStravaWebhook(req: FastifyRequest, reply: FastifyReply) {
  const event = stravaWebhookBody.parse(req.body);
  return reply.code(202).send(await repoQueueStravaSync(event));
}
