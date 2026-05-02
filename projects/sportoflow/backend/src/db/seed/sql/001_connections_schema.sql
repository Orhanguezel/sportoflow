CREATE TABLE IF NOT EXISTS oauth_connections (
  id CHAR(26) PRIMARY KEY,
  user_id CHAR(26) NOT NULL,
  provider ENUM('strava','garmin','apple','google') NOT NULL,
  provider_user_id VARCHAR(255) NOT NULL,
  access_token TEXT NOT NULL,
  refresh_token TEXT,
  expires_at TIMESTAMP NULL,
  scopes JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uniq_provider (provider, provider_user_id),
  INDEX idx_user_provider (user_id, provider),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
