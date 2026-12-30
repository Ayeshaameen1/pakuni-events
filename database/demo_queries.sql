-- Run these in MySQL Workbench during your demo
USE pakuni_events;
SELECT * FROM vw_user_profile;
SELECT u.email, a.action, a.created_at FROM auth_audit a JOIN users u USING (user_id) ORDER BY a.audit_id DESC;
SELECT un.name, COUNT(u.user_id) AS total_users
FROM universities un LEFT JOIN users u USING (university_id)
GROUP BY un.university_id, un.name ORDER BY total_users DESC;
EXPLAIN SELECT * FROM users WHERE email = 'f2023-0412@umt.edu.pk';
SHOW TRIGGERS;
SHOW PROCEDURE STATUS WHERE Db = 'pakuni_events';
-- Events module
SELECT status, COUNT(*) FROM vw_events GROUP BY status;
SELECT category, COUNT(*) FROM vw_events GROUP BY category;
SELECT u.email, v.title, r.registration_code FROM event_registrations r
  JOIN users u USING (user_id) JOIN vw_events v ON v.event_id = r.event_id;
EXPLAIN SELECT * FROM events WHERE category_id = 1 ORDER BY start_at;
-- Sprint 2
SELECT role, COUNT(*) FROM users GROUP BY role;
SELECT v.title, ROUND(AVG(r.rating), 1) AS average, COUNT(*) AS reviews
FROM reviews r JOIN vw_events v ON v.event_id = r.event_id GROUP BY v.event_id, v.title ORDER BY average DESC LIMIT 10;
SHOW CREATE TABLE reviews;
