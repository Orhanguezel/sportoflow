import type { InsightResponse, InsightType } from './schema';

export async function repoGetInsight(type: InsightType): Promise<InsightResponse> {
  return { type, payload: { status: 'phase0' } };
}
