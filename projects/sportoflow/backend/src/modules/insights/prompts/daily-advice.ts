export function buildDailyAdvicePrompt(context: Record<string, unknown>) {
  // Strava activity data is used only as user-specific context, never for AI training.
  return { kind: 'daily_advice', context };
}
