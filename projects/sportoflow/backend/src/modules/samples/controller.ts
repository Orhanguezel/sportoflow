import type { FastifyReply, FastifyRequest } from 'fastify';
import { repoListSamples } from './repository';
import { samplesParams } from './validation';

export async function listSamples(req: FastifyRequest, reply: FastifyReply) {
  const params = samplesParams.parse(req.params);
  return reply.send({ data: await repoListSamples(params.activityId) });
}
