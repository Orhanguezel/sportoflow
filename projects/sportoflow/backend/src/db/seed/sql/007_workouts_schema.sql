CREATE TABLE IF NOT EXISTS workouts (
  id CHAR(26) PRIMARY KEY,
  user_id CHAR(26) NOT NULL,
  source_recommendation_id CHAR(26),
  title VARCHAR(160) NOT NULL,
  status ENUM('draft','active','completed','archived') NOT NULL DEFAULT 'draft',
  starts_on DATE,
  ends_on DATE,
  plan JSON NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_user_status (user_id, status),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (source_recommendation_id) REFERENCES ai_recommendations(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
