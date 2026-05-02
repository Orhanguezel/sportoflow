export interface ActivitySummary {
  id: string;
  source: 'strava' | 'garmin' | 'fit_upload' | 'manual';
  sportType: string | null;
  startedAt: string;
  durationSec: number;
}
