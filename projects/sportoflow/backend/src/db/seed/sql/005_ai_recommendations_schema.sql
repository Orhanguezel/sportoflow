CREATE TABLE IF NOT EXISTS ai_recommendations (
  id CHAR(26) PRIMARY KEY,
  user_id CHAR(26) NOT NULL,
  type ENUM('weekly_summary','daily_advice','workout_plan','race_plan') NOT NULL,
  payload JSON NOT NULL,
  prompt_version VARCHAR(20),
  model_used VARCHAR(50),
  tokens_in INT,
  tokens_out INT,
  cost_usd_micros INT,
  generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_user_type_date (user_id, type, generated_at DESC),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
