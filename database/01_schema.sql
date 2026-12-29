-- PakUni Events | Sprint 1: authentication (MySQL 8.0+)
CREATE DATABASE IF NOT EXISTS pakuni_events CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE pakuni_events;

CREATE TABLE IF NOT EXISTS universities (
  university_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  city VARCHAR(60)  NOT NULL
);

CREATE TABLE IF NOT EXISTS departments (
  department_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS users (
  user_id        INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  full_name      VARCHAR(100) NOT NULL,
  email          VARCHAR(150) NOT NULL UNIQUE,
  password_hash  CHAR(60)     NOT NULL,
  role           ENUM('student','organizer','admin') NOT NULL DEFAULT 'student',
  university_id  INT UNSIGNED NULL,
  department_id  INT UNSIGNED NULL,
  student_id     VARCHAR(30) NULL,
  phone          VARCHAR(20) NULL,
  is_verified    BOOLEAN NOT NULL DEFAULT FALSE,
  token_version  INT UNSIGNED NOT NULL DEFAULT 0,
  created_at     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_users_university FOREIGN KEY (university_id) REFERENCES universities(university_id) ON DELETE SET NULL,
  CONSTRAINT fk_users_department FOREIGN KEY (department_id) REFERENCES departments(department_id) ON DELETE SET NULL,
  CONSTRAINT chk_users_name CHECK (CHAR_LENGTH(TRIM(full_name)) >= 2),
  INDEX idx_users_university_role (university_id, role)
);

CREATE TABLE IF NOT EXISTS otp_codes (
  otp_id      BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id     INT UNSIGNED NOT NULL,
  purpose     ENUM('verify_email','reset_password') NOT NULL,
  code_hash   CHAR(64) NOT NULL,
  expires_at  DATETIME NOT NULL,
  attempts    TINYINT UNSIGNED NOT NULL DEFAULT 0,
  used_at     DATETIME NULL,
  created_at  DATETIME NOT NULL,
  CONSTRAINT fk_otp_user FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
  INDEX idx_otp_lookup (user_id, purpose, used_at)
);

CREATE TABLE IF NOT EXISTS auth_audit (
  audit_id    BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id     INT UNSIGNED NOT NULL,
  action      ENUM('registered','email_verified','password_changed','login') NOT NULL,
  created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_audit_user FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
  INDEX idx_audit_user_time (user_id, created_at)
);
