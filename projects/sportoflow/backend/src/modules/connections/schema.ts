export type ConnectionProvider = 'strava' | 'garmin' | 'apple' | 'google';

export interface ConnectionSummary {
  id: string;
  provider: ConnectionProvider;
  providerUserId: string;
  expiresAt: string | null;
}
