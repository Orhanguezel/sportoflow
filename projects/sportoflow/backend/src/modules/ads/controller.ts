import type { FastifyReply, FastifyRequest } from 'fastify';
import { repoListAds, repoTrackAdImpression } from './repository';
import { adImpressionBody } from './validation';

export async function listAds(_req: FastifyRequest, reply: FastifyReply) {
  return reply.send(await repoListAds());
}

export async function trackAdImpression(req: FastifyRequest, reply: FastifyReply) {
  const body = adImpressionBody.parse(req.body);
  return reply.code(201).send(await repoTrackAdImpression(body));
}
