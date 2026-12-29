USE pakuni_events;

-- Universities, categories and demo events are seeded by server/scripts/seed.js
-- from database/data/*.txt (run: npm run db:setup)

INSERT IGNORE INTO departments (name) VALUES
 ('Computer Science & AI'), ('Software Engineering'), ('Electrical Engineering'),
 ('Business & Management'), ('Architecture & Design');
