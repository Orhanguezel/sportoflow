export type InsightType = 'weekly_summary' | 'daily_advice' | 'workout_plan';

export interface InsightResponse {
  type: InsightType;
  payload: Record<string, unknown>;
}
