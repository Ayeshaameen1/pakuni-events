-- Core feature 3: event reviews (safe to re-run)
USE pakuni_events;

-- The composite foreign key lets the database itself guarantee that only a registered user can review an event.
CREATE TABLE IF NOT EXISTS reviews (
  review_id  BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  event_id   INT UNSIGNED NOT NULL,
  user_id    INT UNSIGNED NOT NULL,
  rating     TINYINT UNSIGNED NOT NULL,
  comment    VARCHAR(500) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_review (event_id, user_id),
  INDEX idx_review_user (user_id),
  CONSTRAINT chk_review_rating CHECK (rating BETWEEN 1 AND 5),
  CONSTRAINT fk_review_registration FOREIGN KEY (event_id, user_id)
    REFERENCES event_registrations(event_id, user_id) ON DELETE CASCADE
);
