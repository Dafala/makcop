-- DataCoP Community membership database
-- Run in phpMyAdmin against the dedicated staging database first.
-- MySQL 8 / MariaDB with InnoDB; store all timestamp values as UTC.
-- Note: CREATE TABLE IF NOT EXISTS does not upgrade existing table definitions.

CREATE TABLE IF NOT EXISTS users (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(150) NOT NULL,
  email VARCHAR(254) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  country VARCHAR(100) NOT NULL,
  organisation VARCHAR(255) NOT NULL,
  job_title VARCHAR(150) NOT NULL,
  interest VARCHAR(150) NOT NULL,
  role ENUM('member', 'moderator', 'admin') NOT NULL DEFAULT 'member',
  status ENUM('pending', 'active', 'suspended') NOT NULL DEFAULT 'pending',
  email_verified_at DATETIME NULL,
  privacy_consent_at DATETIME NOT NULL,
  privacy_policy_version VARCHAR(20) NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS sessions (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL,
  token_hash CHAR(64) NOT NULL UNIQUE,
  expires_at DATETIME NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_sessions_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_session_expiry (expires_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS account_tokens (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL,
  token_hash CHAR(64) NOT NULL UNIQUE,
  token_type ENUM('verify_email','password_reset') NOT NULL,
  expires_at DATETIME NOT NULL,
  used_at DATETIME NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_account_tokens_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_account_token_expiry (expires_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Verify schema after creating:
-- SHOW TABLES;
-- DESCRIBE users;
-- DESCRIBE sessions;
-- DESCRIBE account_tokens;

-- Maintenance query (run as scheduled job only after reviewing local requirements):
-- DELETE FROM sessions WHERE expires_at < UTC_TIMESTAMP();
-- DELETE FROM account_tokens WHERE expires_at < UTC_TIMESTAMP()
--   OR (used_at IS NOT NULL AND used_at < DATE_SUB(UTC_TIMESTAMP(), INTERVAL 30 DAY));
