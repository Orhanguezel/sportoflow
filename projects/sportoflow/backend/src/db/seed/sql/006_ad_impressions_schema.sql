CREATE TABLE IF NOT EXISTS ad_impressions (
  id CHAR(26) PRIMARY KEY,
  user_id CHAR(26) NOT NULL,
  product_sku VARCHAR(100) NOT NULL,
  context ENUM('weekly_summary','workout_advice','profile_banner') NOT NULL,
  shown_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  clicked_at TIMESTAMP NULL,
  converted_at TIMESTAMP NULL,
  revenue_cents INT NULL,
  INDEX idx_user (user_id),
  INDEX idx_sku (product_sku),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
