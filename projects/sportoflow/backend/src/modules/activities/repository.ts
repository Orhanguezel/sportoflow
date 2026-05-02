import type { ActivitySummary } from './schema';

export async function repoListActivities(): Promise<ActivitySummary[]> {
  return [];
}

export async function repoGetActivity(id: string) {
  return { id, data: null };
}
