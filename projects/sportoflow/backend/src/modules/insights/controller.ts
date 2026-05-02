import type { FastifyReply, FastifyRequest } from 'fastify';
import { repoGetInsight } from './repository';
import { insightQuery } from './validation';

export async function getWeeklyInsight(req: FastifyRequest, reply: FastifyReply) {
  insightQuery.parse(req.query);
  return reply.send(await repoGetInsight('weekly_summary'));
}

export async function getDailyAdvice(req: FastifyRequest, reply: FastifyReply) {
  insightQuery.parse(req.query);
  return reply.send(await repoGetInsight('daily_advice'));
}
