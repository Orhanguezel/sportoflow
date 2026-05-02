import type { FastifyReply, FastifyRequest } from 'fastify';
import { repoGetSubscription, repoVerifyReceipt } from './repository';
import { receiptBody } from './validation';

export async function getSubscription(_req: FastifyRequest, reply: FastifyReply) {
  return reply.send(await repoGetSubscription());
}

export async function verifyReceipt(req: FastifyRequest, reply: FastifyReply) {
  const body = receiptBody.parse(req.body);
  return reply.send(await repoVerifyReceipt(body.receipt));
}
