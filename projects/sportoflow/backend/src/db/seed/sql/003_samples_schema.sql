CREATE TABLE IF NOT EXISTS activity_samples (
  activity_id CHAR(26) NOT NULL,
  ts TIMESTAMP(3) NOT NULL,
  hr SMALLINT,
  speed_mps FLOAT,
  lat DOUBLE,
  lon DOUBLE,
  altitude_m FLOAT,
  power_w SMALLINT,
  cadence SMALLINT,
  PRIMARY KEY (activity_id, ts),
  INDEX idx_ts (ts)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
PARTITION BY RANGE (UNIX_TIMESTAMP(ts)) (
  PARTITION p_init VALUES LESS THAN (MAXVALUE)
);
