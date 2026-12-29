-- Events module (safe to re-run). City comes from the university; status and seats are
-- calculated in vw_events so they can never go stale.
USE pakuni_events;

CREATE TABLE IF NOT EXISTS event_categories (
  category_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name  VARCHAR(60) NOT NULL UNIQUE,
  slug  VARCHAR(60) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS organizers (
  organizer_id  INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  university_id INT UNSIGNED NOT NULL,
  name          VARCHAR(120) NOT NULL,
  UNIQUE KEY uq_organizer (university_id, name),
  CONSTRAINT fk_organizer_university FOREIGN KEY (university_id) REFERENCES universities(university_id) ON DELETE CASCADE
);

-- Times are Pakistan Standard Time (UTC+5, no daylight saving)
CREATE TABLE IF NOT EXISTS events (
  event_id       INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  seed_key       VARCHAR(80) NULL UNIQUE,
  title          VARCHAR(150) NOT NULL,
  description    TEXT NOT NULL,
  university_id  INT UNSIGNED NOT NULL,
  category_id    INT UNSIGNED NOT NULL,
  organizer_id   INT UNSIGNED NOT NULL,
  venue          VARCHAR(150) NOT NULL,
  start_at       DATETIME NOT NULL,
  end_at         DATETIME NOT NULL,
  registration_deadline DATETIME NOT NULL,
  capacity       INT UNSIGNED NOT NULL,
  reserved_seats INT UNSIGNED NOT NULL DEFAULT 0,
  price          DECIMAL(8,2) NOT NULL DEFAULT 0,
  event_type     ENUM('online','offline','hybrid') NOT NULL,
  image_url      VARCHAR(255) NOT NULL,
  is_featured    BOOLEAN NOT NULL DEFAULT FALSE,
  is_demo        BOOLEAN NOT NULL DEFAULT FALSE,
  view_count     INT UNSIGNED NOT NULL DEFAULT 0,
  created_at     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_event_university FOREIGN KEY (university_id) REFERENCES universities(university_id),
  CONSTRAINT fk_event_category FOREIGN KEY (category_id) REFERENCES event_categories(category_id),
  CONSTRAINT fk_event_organizer FOREIGN KEY (organizer_id) REFERENCES organizers(organizer_id),
  CONSTRAINT chk_event_times CHECK (end_at > start_at AND registration_deadline <= end_at),
  CONSTRAINT chk_event_seats CHECK (capacity > 0 AND reserved_seats <= capacity),
  CONSTRAINT chk_event_price CHECK (price >= 0),
  INDEX idx_event_start (start_at),
  INDEX idx_event_end (end_at),
  INDEX idx_event_university (university_id, start_at),
  INDEX idx_event_category (category_id, start_at)
);

CREATE TABLE IF NOT EXISTS event_registrations (
  registration_id   BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  event_id          INT UNSIGNED NOT NULL,
  user_id           INT UNSIGNED NOT NULL,
  registration_code CHAR(12) NOT NULL UNIQUE,
  created_at        TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_registration (event_id, user_id),
  INDEX idx_registration_user (user_id, created_at),
  CONSTRAINT fk_reg_event FOREIGN KEY (event_id) REFERENCES events(event_id) ON DELETE CASCADE,
  CONSTRAINT fk_reg_user FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS saved_events (
  user_id    INT UNSIGNED NOT NULL,
  event_id   INT UNSIGNED NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, event_id),
  CONSTRAINT fk_saved_user FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
  CONSTRAINT fk_saved_event FOREIGN KEY (event_id) REFERENCES events(event_id) ON DELETE CASCADE
);
