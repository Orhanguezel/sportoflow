import type { FastifyReply, FastifyRequest } from 'fastify';
import { repoGetActivity, repoListActivities } from './repository';
import { activityListQuery, activityParams } from './validation';

export async function listActivities(req: FastifyRequest, reply: FastifyReply) {
  activityListQuery.parse(req.query);
  return reply.send({ data: await repoListActivities() });
}

export async function getActivity(req: FastifyRequest, reply: FastifyReply) {
  const params = activityParams.parse(req.params);
  return reply.send(await repoGetActivity(params.id));
}
