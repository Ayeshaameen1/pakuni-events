# Delivery report

## Why Google Sign-In did not work
There was no Google integration: all four buttons only displayed a fixed message.

## Files created
- database: `04_events.sql`, `05_event_routines.sql`, `data/universities.txt`, `data/events.txt`
- server: `src/events.js`, `scripts/migrate.js`, `scripts/seed.js`
- client: `src/events/` (8 files), `src/components/` `EventCard.jsx`, `GoogleButton.jsx`, `States.jsx`, `src/pages/Universities.jsx`, `public/images/categories/` (25 SVG)
- `CHANGES.md`

## Files modified
- database: `02_routines.sql`, `03_seed.sql` (university inserts moved to `seed.js`), `demo_queries.sql`
- server: `src/auth.js`, `src/index.js`, `scripts/db-setup.js`, `.env.example`, `package.json`, `package-lock.json`
- client: `vite.config.js`, `src/routes.jsx`, pages `Home`, `AllEvents`, `EventDetails`, `EventCalendar`, `SavedEvents`, `EventHistory`, `SignIn`, `SignUp`, `Login`, `Register`
- `README.md`

No files deleted. `stitch_original/` is untouched.

## Database changes
- New tables: event_categories, organizers, events, event_registrations, saved_events
- New view `vw_events`, procedure `sp_register_event`
- `universities`: name widened to 150, new `sector` column; 7 names corrected (same IDs, so user links are kept)
- `users`: `password_hash` now allows NULL (Google-only accounts), new unique `google_sub`
- Nothing is dropped; no user is deleted

## Counts
- Universities: 187 total (177 added). Names were cross-checked against Wikipedia's provincial lists and HEC's campus page, not verified one by one. Confirm recognition on hec.gov.pk.
- Events: 200 demo events (8 in each of 25 categories): 25 completed, 25 ongoing, 150 upcoming
- "Trending" = views + registrations; demo view counts are sample values

## Google OAuth status
**Implemented, not yet tested with real Google credentials.**
Google Identity Services button; the server verifies the ID token with `google-auth-library`.
- New account: role `student`, marked verified
- Same email as a password account: linked, not duplicated (only for Gmail / Google Workspace addresses)
- Unverified password account with the same email: its old password is removed
- Account logic was tested with the signature check replaced by a test stub. Google's servers were unreachable from the test machine.

## Environment variables (`server/.env`)
`PORT, DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, JWT_SECRET, ALLOWED_EMAIL_SUFFIX, SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS`, plus new `GOOGLE_CLIENT_ID`.
`GOOGLE_CLIENT_SECRET` is listed but unused.

## Run
    npm run setup
    npm run db:setup
    npm run dev

## Remaining manual steps
1. Create the Google client ID (README, "Google sign-in setup") and test sign-in.
2. Optional: SMTP settings for real verification emails.

## Test results (Ubuntu, MySQL 8.0, Node 22; not Windows)
- 62/62 API checks: password login, verification, reset, every filter, registration, duplicate / full / closed refusal, two users racing for the last seat, saved events, Google account rules
- Upgrade from the original database: existing user kept and could still sign in
- 47/47 browser checks: all routes, search and filters, details, sign-in, registration, saved, history, sign-out, mobile width
- `npm run build` succeeds
- Not tested: real Google popup, real email delivery, Windows

## Things to check
The sign-in and sign-up side panels still name real events ("LUMS Olympiad '26", "FAST Softec '26", "NUST EME TechFest") with dates and prices from the original design. These are not marked as demo; replace them if the project will be shown publicly. `BuyTickets` and `Payment` are also still static screens.


# Sprint 1 completion (30 Dec 2026)
- Headers show the signed-in user's name instead of Login/Register (`components/HeaderAuth.jsx`)
- Profile shows real registrations; the sample tickets and the fixed "0 Passes" are gone
- `vw_events.status` has a fixed collation: `WHERE status = 'upcoming'` failed in Workbench-style connections
- If SMTP fails, the code is printed in the terminal (not in production) and the request no longer hangs
- New: `npm run check`, `docs/SPRINT1_GUIDE.md`, `docs/screens/`; stricter `.gitignore`

# Sprint 2 (Dec 2026)
- New: event management, registration editing and cancelling, reviews, profile editing, admin role and user list, dashboard
- New tables/columns: `reviews`, `events.created_by`, `event_registrations.phone` and `.note`. Existing accounts and registrations are kept.
- Demo people use `@demo.pakuni.invalid` addresses and have no password
- Invented numbers and outdated real event names were removed from the About, Sign In, Sign Up and Register pages
