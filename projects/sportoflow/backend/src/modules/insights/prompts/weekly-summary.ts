export function buildWeeklySummaryPrompt(context: Record<string, unknown>) {
  // Strava activity data is used only as user-specific context, never for AI training.
  return { kind: 'weekly_summary', context };
}
