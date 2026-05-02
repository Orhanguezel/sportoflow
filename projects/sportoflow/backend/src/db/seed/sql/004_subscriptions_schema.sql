CREATE TABLE IF NOT EXISTS subscriptions (
  id CHAR(26) PRIMARY KEY,
  user_id CHAR(26) NOT NULL,
  tier ENUM('free','premium','sponsored') NOT NULL DEFAULT 'free',
  status ENUM('active','cancelled','expired','trial') NOT NULL,
  trial_ends_at TIMESTAMP NULL,
  current_period_end TIMESTAMP NULL,
  store ENUM('apple','google','stripe') NULL,
  store_subscription_id VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_user_status (user_id, status),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
