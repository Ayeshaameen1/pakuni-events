-- Event view and registration procedure (safe to re-run)
USE pakuni_events;

-- status has a fixed collation, so WHERE status = 'upcoming' works from Workbench and from Node
CREATE OR REPLACE VIEW vw_events AS
SELECT e.event_id, e.title, e.description, e.venue, e.start_at, e.end_at, e.registration_deadline,
       e.capacity, e.price, e.event_type, e.image_url, e.is_featured, e.is_demo, e.view_count, e.created_at, e.created_by,
       u.university_id, u.name AS university, u.city,
       c.category_id, c.name AS category, c.slug AS category_slug,
       o.name AS organizer,
       (SELECT COUNT(*) FROM event_registrations r WHERE r.event_id = e.event_id) AS registrations,
       GREATEST(0, CAST(e.capacity AS SIGNED) - CAST(e.reserved_seats AS SIGNED)
         - (SELECT COUNT(*) FROM event_registrations r WHERE r.event_id = e.event_id)) AS seats_left,
       (CASE WHEN UTC_TIMESTAMP() + INTERVAL 5 HOUR < e.start_at THEN _utf8mb4'upcoming'
            WHEN UTC_TIMESTAMP() + INTERVAL 5 HOUR <= e.end_at THEN _utf8mb4'ongoing'
            ELSE _utf8mb4'completed' END) COLLATE utf8mb4_0900_ai_ci AS status
FROM events e
JOIN universities u ON u.university_id = e.university_id
JOIN event_categories c ON c.category_id = e.category_id
JOIN organizers o ON o.organizer_id = e.organizer_id;

DROP PROCEDURE IF EXISTS sp_register_event;

DELIMITER $$

-- The event row is locked, so two people can never take the last seat together.
CREATE PROCEDURE sp_register_event(IN p_event INT UNSIGNED, IN p_user INT UNSIGNED, IN p_code CHAR(12))
BEGIN
  DECLARE v_capacity, v_reserved, v_taken INT DEFAULT NULL;
  DECLARE v_deadline, v_end DATETIME DEFAULT NULL;
  DECLARE v_result VARCHAR(20);
  DECLARE v_now DATETIME;
  DECLARE CONTINUE HANDLER FOR NOT FOUND BEGIN END;
  DECLARE EXIT HANDLER FOR SQLEXCEPTION
  BEGIN
    ROLLBACK;
    RESIGNAL;
  END;

  SET TRANSACTION ISOLATION LEVEL READ COMMITTED;
  START TRANSACTION;
  SET v_now = UTC_TIMESTAMP() + INTERVAL 5 HOUR;
  SELECT capacity, reserved_seats, registration_deadline, end_at
    INTO v_capacity, v_reserved, v_deadline, v_end
    FROM events WHERE event_id = p_event FOR UPDATE;

  IF v_capacity IS NULL THEN
    SET v_result = 'not_found';
  ELSEIF EXISTS (SELECT 1 FROM event_registrations WHERE event_id = p_event AND user_id = p_user) THEN
    SET v_result = 'duplicate';
  ELSEIF v_now > v_deadline OR v_now > v_end THEN
    SET v_result = 'closed';
  ELSE
    SELECT COUNT(*) INTO v_taken FROM event_registrations WHERE event_id = p_event;
    IF v_taken + v_reserved >= v_capacity THEN
      SET v_result = 'full';
    ELSE
      INSERT INTO event_registrations (event_id, user_id, registration_code) VALUES (p_event, p_user, p_code);
      SET v_result = 'ok';
    END IF;
  END IF;
  COMMIT;

  SELECT v_result AS result;
END$$

DELIMITER ;
