import {
  char,
  date,
  float,
  index,
  int,
  json,
  mysqlEnum,
  mysqlTable,
  primaryKey,
  smallint,
  text,
  timestamp,
  uniqueIndex,
  varchar,
} from 'drizzle-orm/mysql-core';

export const users = mysqlTable('users', {
  id: char('id', { length: 26 }).primaryKey(),
  email: varchar('email', { length: 255 }).notNull(),
  passwordHash: varchar('password_hash', { length: 255 }),
  displayName: varchar('display_name', { length: 100 }),
  locale: mysqlEnum('locale', ['tr', 'en']).default('tr'),
  timezone: varchar('timezone', { length: 64 }).default('Europe/Istanbul'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow().onUpdateNow(),
  deletedAt: timestamp('deleted_at'),
}, (table) => [uniqueIndex('uniq_users_email').on(table.email)]);

export const oauthConnections = mysqlTable('oauth_connections', {
  id: char('id', { length: 26 }).primaryKey(),
  userId: char('user_id', { length: 26 }).notNull().references(() => users.id, { onDelete: 'cascade' }),
  provider: mysqlEnum('provider', ['strava', 'garmin', 'apple', 'google']).notNull(),
  providerUserId: varchar('provider_user_id', { length: 255 }).notNull(),
  accessToken: text('access_token').notNull(),
  refreshToken: text('refresh_token'),
  expiresAt: timestamp('expires_at'),
  scopes: json('scopes').$type<string[]>(),
  createdAt: timestamp('created_at').defaultNow(),
}, (table) => [
  uniqueIndex('uniq_provider').on(table.provider, table.providerUserId),
  index('idx_user_provider').on(table.userId, table.provider),
]);

export const activities = mysqlTable('activities', {
  id: char('id', { length: 26 }).primaryKey(),
  userId: char('user_id', { length: 26 }).notNull().references(() => users.id, { onDelete: 'cascade' }),
  source: mysqlEnum('source', ['strava', 'garmin', 'fit_upload', 'manual']).notNull(),
  sourceActivityId: varchar('source_activity_id', { length: 255 }),
  sportType: varchar('sport_type', { length: 50 }),
  startedAt: timestamp('started_at').notNull(),
  durationSec: int('duration_sec').notNull(),
  distanceM: int('distance_m'),
  elevationM: int('elevation_m'),
  avgHr: smallint('avg_hr'),
  maxHr: smallint('max_hr'),
  avgPaceSecPerKm: smallint('avg_pace_sec_per_km'),
  calories: smallint('calories'),
  rawFitS3Key: varchar('raw_fit_s3_key', { length: 500 }),
  metadata: json('metadata').$type<Record<string, unknown>>(),
  createdAt: timestamp('created_at').defaultNow(),
}, (table) => [
  index('idx_user_started').on(table.userId, table.startedAt),
  uniqueIndex('uniq_source').on(table.source, table.sourceActivityId),
]);

export const activitySamples = mysqlTable('activity_samples', {
  activityId: char('activity_id', { length: 26 }).notNull(),
  ts: timestamp('ts', { fsp: 3 }).notNull(),
  hr: smallint('hr'),
  speedMps: float('speed_mps'),
  lat: float('lat'),
  lon: float('lon'),
  altitudeM: float('altitude_m'),
  powerW: smallint('power_w'),
  cadence: smallint('cadence'),
}, (table) => [
  primaryKey({ columns: [table.activityId, table.ts] }),
  index('idx_ts').on(table.ts),
]);

export const subscriptions = mysqlTable('subscriptions', {
  id: char('id', { length: 26 }).primaryKey(),
  userId: char('user_id', { length: 26 }).notNull().references(() => users.id, { onDelete: 'cascade' }),
  tier: mysqlEnum('tier', ['free', 'premium', 'sponsored']).notNull().default('free'),
  status: mysqlEnum('status', ['active', 'cancelled', 'expired', 'trial']).notNull(),
  trialEndsAt: timestamp('trial_ends_at'),
  currentPeriodEnd: timestamp('current_period_end'),
  store: mysqlEnum('store', ['apple', 'google', 'stripe']),
  storeSubscriptionId: varchar('store_subscription_id', { length: 255 }),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow().onUpdateNow(),
}, (table) => [index('idx_user_status').on(table.userId, table.status)]);

export const aiRecommendations = mysqlTable('ai_recommendations', {
  id: char('id', { length: 26 }).primaryKey(),
  userId: char('user_id', { length: 26 }).notNull().references(() => users.id, { onDelete: 'cascade' }),
  type: mysqlEnum('type', ['weekly_summary', 'daily_advice', 'workout_plan', 'race_plan']).notNull(),
  payload: json('payload').$type<Record<string, unknown>>().notNull(),
  promptVersion: varchar('prompt_version', { length: 20 }),
  modelUsed: varchar('model_used', { length: 50 }),
  tokensIn: int('tokens_in'),
  tokensOut: int('tokens_out'),
  costUsdMicros: int('cost_usd_micros'),
  generatedAt: timestamp('generated_at').defaultNow(),
}, (table) => [index('idx_user_type_date').on(table.userId, table.type, table.generatedAt)]);

export const adImpressions = mysqlTable('ad_impressions', {
  id: char('id', { length: 26 }).primaryKey(),
  userId: char('user_id', { length: 26 }).notNull().references(() => users.id, { onDelete: 'cascade' }),
  productSku: varchar('product_sku', { length: 100 }).notNull(),
  context: mysqlEnum('context', ['weekly_summary', 'workout_advice', 'profile_banner']).notNull(),
  shownAt: timestamp('shown_at').defaultNow(),
  clickedAt: timestamp('clicked_at'),
  convertedAt: timestamp('converted_at'),
  revenueCents: int('revenue_cents'),
}, (table) => [index('idx_user').on(table.userId), index('idx_sku').on(table.productSku)]);

export const workouts = mysqlTable('workouts', {
  id: char('id', { length: 26 }).primaryKey(),
  userId: char('user_id', { length: 26 }).notNull().references(() => users.id, { onDelete: 'cascade' }),
  sourceRecommendationId: char('source_recommendation_id', { length: 26 }).references(() => aiRecommendations.id, { onDelete: 'set null' }),
  title: varchar('title', { length: 160 }).notNull(),
  status: mysqlEnum('status', ['draft', 'active', 'completed', 'archived']).notNull().default('draft'),
  startsOn: date('starts_on'),
  endsOn: date('ends_on'),
  plan: json('plan').$type<Record<string, unknown>>().notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow().onUpdateNow(),
}, (table) => [index('idx_user_status').on(table.userId, table.status)]);
