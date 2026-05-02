import type { FastifyReply, FastifyRequest } from 'fastify';
import { repoDisconnectProvider, repoListConnections } from './repository';
import { providerParams } from './validation';

const currentUserId = 'phase0-user';

export async function listConnections(_req: FastifyRequest, reply: FastifyReply) {
  return reply.send({ data: await repoListConnections(currentUserId) });
}

export async function disconnectConnection(req: FastifyRequest, reply: FastifyReply) {
  const params = providerParams.parse(req.params);
  return reply.send(await repoDisconnectProvider(currentUserId, params.provider));
}
