-- Views, triggers and stored procedures (safe to re-run)
USE pakuni_events;

CREATE OR REPLACE VIEW vw_user_profile AS
SELECT u.user_id, u.full_name, u.email, u.role, u.student_id, u.phone, u.is_verified, u.token_version,
       un.name AS university, un.city, d.name AS department, u.created_at
FROM users u
LEFT JOIN universities un ON un.university_id = u.university_id
LEFT JOIN departments d ON d.department_id = u.department_id;

DROP TRIGGER IF EXISTS trg_users_after_insert;
DROP TRIGGER IF EXISTS trg_users_after_update;
DROP PROCEDURE IF EXISTS sp_register_user;
DROP PROCEDURE IF EXISTS sp_issue_otp;
DROP PROCEDURE IF EXISTS sp_use_otp;

DELIMITER $$

CREATE TRIGGER trg_users_after_insert AFTER INSERT ON users
FOR EACH ROW
BEGIN
  INSERT INTO auth_audit (user_id, action) VALUES (NEW.user_id, 'registered');
END$$

CREATE TRIGGER trg_users_after_update AFTER UPDATE ON users
FOR EACH ROW
BEGIN
  IF OLD.is_verified = FALSE AND NEW.is_verified = TRUE THEN
    INSERT INTO auth_audit (user_id, action) VALUES (NEW.user_id, 'email_verified');
  END IF;
  IF NOT (OLD.password_hash <=> NEW.password_hash) AND NEW.password_hash IS NOT NULL THEN
    INSERT INTO auth_audit (user_id, action) VALUES (NEW.user_id, 'password_changed');
  END IF;
END$$

-- Only one active code per user and purpose
CREATE PROCEDURE sp_issue_otp(IN p_user INT UNSIGNED, IN p_purpose VARCHAR(20), IN p_hash CHAR(64))
BEGIN
  UPDATE otp_codes SET used_at = UTC_TIMESTAMP()
   WHERE user_id = p_user AND purpose = p_purpose AND used_at IS NULL;
  INSERT INTO otp_codes (user_id, purpose, code_hash, expires_at, created_at)
  VALUES (p_user, p_purpose, p_hash, UTC_TIMESTAMP() + INTERVAL 15 MINUTE, UTC_TIMESTAMP());
END$$

-- User + verification code are saved together, or not at all
CREATE PROCEDURE sp_register_user(
  IN p_name VARCHAR(100), IN p_email VARCHAR(150), IN p_password_hash CHAR(60), IN p_role VARCHAR(20),
  IN p_university VARCHAR(150), IN p_department VARCHAR(100), IN p_student_id VARCHAR(30),
  IN p_phone VARCHAR(20), IN p_code_hash CHAR(64))
BEGIN
  DECLARE v_user INT UNSIGNED;
  DECLARE EXIT HANDLER FOR SQLEXCEPTION
  BEGIN
    ROLLBACK;
    RESIGNAL;
  END;

  START TRANSACTION;
  INSERT INTO users (full_name, email, password_hash, role, university_id, department_id, student_id, phone)
  VALUES (p_name, p_email, p_password_hash, p_role,
          (SELECT university_id FROM universities WHERE name = p_university),
          (SELECT department_id FROM departments WHERE name = p_department),
          p_student_id, p_phone);
  SET v_user = LAST_INSERT_ID();
  CALL sp_issue_otp(v_user, 'verify_email', p_code_hash);
  COMMIT;
END$$

-- Checks a code under a row lock. Returns ok = 1 or 0.
-- 5 wrong attempts kill the code. A correct code verifies the email, and
-- for password reset also stores the new hash and logs out old sessions.
CREATE PROCEDURE sp_use_otp(IN p_email VARCHAR(150), IN p_purpose VARCHAR(20),
                            IN p_hash CHAR(64), IN p_new_password_hash CHAR(60))
BEGIN
  DECLARE v_user INT UNSIGNED DEFAULT NULL;
  DECLARE v_otp BIGINT UNSIGNED DEFAULT NULL;
  DECLARE v_hash CHAR(64);
  DECLARE v_ok BOOLEAN DEFAULT FALSE;
  DECLARE CONTINUE HANDLER FOR NOT FOUND BEGIN END;
  DECLARE EXIT HANDLER FOR SQLEXCEPTION
  BEGIN
    ROLLBACK;
    RESIGNAL;
  END;

  START TRANSACTION;
  SELECT user_id INTO v_user FROM users WHERE email = p_email;
  SELECT otp_id, code_hash INTO v_otp, v_hash FROM otp_codes
   WHERE user_id = v_user AND purpose = p_purpose AND used_at IS NULL
     AND expires_at > UTC_TIMESTAMP() AND attempts < 5
   ORDER BY otp_id DESC LIMIT 1 FOR UPDATE;

  IF v_otp IS NOT NULL THEN
    IF v_hash = p_hash THEN
      SET v_ok = TRUE;
      UPDATE otp_codes SET used_at = UTC_TIMESTAMP() WHERE otp_id = v_otp;
      IF p_purpose = 'reset_password' THEN
        UPDATE users SET password_hash = p_new_password_hash, is_verified = TRUE,
               token_version = token_version + 1 WHERE user_id = v_user;
      ELSE
        UPDATE users SET is_verified = TRUE WHERE user_id = v_user;
      END IF;
    ELSE
      UPDATE otp_codes SET attempts = attempts + 1 WHERE otp_id = v_otp;
    END IF;
  END IF;
  COMMIT;

  SELECT v_ok AS ok;
END$$

DELIMITER ;
