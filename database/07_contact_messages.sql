-- Core feature 4: contact messages (safe to re-run)
USE pakuni_events;

CREATE TABLE IF NOT EXISTS contact_messages (
  message_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id    INT UNSIGNED NOT NULL,
  topic      ENUM('account','event','registration','other') NOT NULL,
  subject    VARCHAR(120) NOT NULL,
  message    VARCHAR(1000) NOT NULL,
  reply      VARCHAR(1000) NULL,          -- written by an admin
  status     ENUM('open','answered') NOT NULL DEFAULT 'open',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_message_user (user_id, created_at),
  INDEX idx_message_status (status),
  CONSTRAINT fk_message_user FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);
