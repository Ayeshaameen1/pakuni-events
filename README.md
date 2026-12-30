# PakUni Events

React + Vite + Tailwind frontend (converted from Google Stitch), Node + Express API, MySQL 8.

**Sprint 1 demo, Google, email and GitHub steps:** [docs/SPRINT1_GUIDE.md](docs/SPRINT1_GUIDE.md). Screens: [docs/screens](docs/screens). Check your setup with `npm run check`.

## Run on Windows 11

### 1. Install once
- Node.js 22 LTS or newer LTS: https://nodejs.org
- MySQL 8 Server + Workbench: https://dev.mysql.com/downloads/  (remember the root password)

Check in a new terminal: `node -v`

### 2. Extract the zip, then open the `pakuni-events` folder in VS Code
Open a terminal (Ctrl + `). Choose **Command Prompt** if PowerShell says "running scripts is disabled".

### 3. Commands
**First time:**

    npm run setup
    copy server\.env.example server\.env

Open `server\.env` and set `DB_PASSWORD` (keep the quotes) and `JWT_SECRET`. Then:

    npm run db:setup
    npm run dev

**Upgrading your existing copy:** back up first, keep your `server\.env`, then run
`npm run setup`, `npm run db:setup`, `npm run dev`. Users and accounts are kept.

Backup (Workbench): Server > Data Export > `pakuni_events`, include routines.

Open http://localhost:5173

## Google sign-in setup
1. Open https://console.cloud.google.com and create a project (e.g. `PakUni Events`).
2. Go to **Google Auth Platform** (search it in the top bar) and click **Get started**.
3. **Branding:** app name `PakUni Events`, your email as support and contact email.
4. **Audience:** choose **External**. While the app is in *Testing*, add your Gmail under **Test users**.
5. **Data Access:** nothing to add (basic email and profile only).
6. **Clients > Create client > Web application.** Under **Authorized JavaScript origins** add both:
   - `http://localhost`
   - `http://localhost:5173`
7. **Authorized redirect URIs:** leave empty. The popup button returns the ID token to the page.
8. Copy the **Client ID** (ends in `.apps.googleusercontent.com`) into `server\.env`:

       GOOGLE_CLIENT_ID=your-id.apps.googleusercontent.com

   The client secret is **not** used. Do not put it anywhere in the project.
9. Restart `npm run dev` and open http://localhost:5173/sign-in (use `localhost`, not `127.0.0.1`).

**Gmail accounts:** `ALLOWED_EMAIL_SUFFIX=.edu.pk` also applies to new Google accounts.
To test with Gmail, set `ALLOWED_EMAIL_SUFFIX=` (empty) and restart.

| Google message | Fix |
|---|---|
| `origin_mismatch` or button does nothing | Check both origins in step 6; changes can take a few minutes |
| `access_denied` | Add your Gmail under Test users |
| "Use your university Google account" | See *Gmail accounts* above |

### 4. Test Sprint 1
1. http://localhost:5173/sign-up and register with any `.edu.pk` address.
2. The 6-digit code appears **in the VS Code terminal** (`[DEV MODE]`).
3. Verify, sign in, see your profile, sign out.
4. Try "Forgot password?".

For real emails, fill the SMTP_ lines in `server\.env` (with Gmail: smtp.gmail.com, port 587, an App Password).

## Sprint 2: core features
Guide, roles and demo order: [docs/SPRINT2_GUIDE.md](docs/SPRINT2_GUIDE.md)

1. **Events** - organizers add, view, edit and delete their own events
2. **Registrations** - users register, view, edit and cancel; organizers see attendees
3. **Reviews** - registered users rate and review an event after it starts
4. **Contact messages** - users send, view, edit and delete messages; admins read all and reply

Also: profile editing, three roles, admin user list, dashboard, search and filters.
First admin: `npm run make-admin -- your@email.com`

### Who did what
| Member | Student ID | Feature | Branch |
|---|---|---|---|
| Ayesha Ameen | F2023266069 | Profile, roles, admin | `feature/profile-roles` |
| Ayesha Ameen | F2023266069 | Core feature 1: Events | `feature/manage-events` |
| Ayesha Ameen | F2023266069 | Core feature 2: Registrations | `feature/registrations` |
| Ayesha Ameen | F2023266069 | Core feature 3: Reviews | `feature/reviews` |
| Ayesha Ameen | F2023266069 | Dashboard, demo data, docs | `feature/dashboard` |

| Saleha Bashir | F2023266015 | Core feature 4: Contact Messages | `feature/contact-messages` |


## Problems
| Message | Fix |
|---|---|
| `ECONNREFUSED ...3306` | Start the MySQL80 (or MySQL84) service in `services.msc` |
| `Access denied for user` | Wrong `DB_PASSWORD` in `server\.env` |
| `Cannot reach the server` in the page | Look at the `[api]` lines in the terminal |
| Port already in use | Close the other terminal running the project |

Health check: http://localhost:5173/api/health

## Events
- 187 universities and campuses (`database/data/universities.txt`) and 200 **demo** events in 25 categories (`database/data/events.txt`). Events are fictional.
- Demo dates are set relative to the day you run `npm run db:setup`. Run it again before a viva to refresh them (events with registrations are left alone).
- Paid events record a registration only. No payment is taken.

## Structure
    client/src/pages/     one component per Stitch screen
    client/src/auth/      API calls, protected route
    client/src/routes.jsx all URLs
    server/src/auth.js    authentication API
    database/             schema, views/triggers/procedures, seed, demo queries
    stitch_original/      your exported HTML, unchanged

## API
| Method | URL (/api/auth/...) |
|---|---|
| POST | register, verify-email, resend-code, login, logout |
| POST | forgot-password, reset-password, google |
| GET  | me, config |

| Method | URL (/api/...) |
|---|---|
| GET  | meta, stats, events, events/:id, events/:id/reviews, my/saved, my/registrations, dashboard, messages |
| POST | events/:id/register, events/:id/save, events/:id/reviews, manage/events, messages |
| PUT | profile, registrations/:id, reviews/:id, manage/events/:id, admin/users/:id/role, messages/:id, messages/:id/reply |
| DELETE | events/:id/save, registrations/:id, reviews/:id, manage/events/:id, messages/:id |
| GET (organizer, admin) | manage/events, manage/events/:id, manage/events/:id/registrations |
| GET (admin) | admin/users |

## Database points for your viva
- Normalised tables: universities, departments, users, otp_codes, auth_audit (foreign keys, CHECK, indexes)
- View: `vw_user_profile`
- Triggers: audit on register, email verification and password change
- Procedures with transactions: `sp_register_user`, `sp_issue_otp`, `sp_use_otp` (row lock with `FOR UPDATE`)
- Security: bcrypt password hashes, hashed OTPs, parameterised queries, JWT in an httpOnly cookie
- Events: event_categories, organizers, events, event_registrations, saved_events
- View `vw_events` calculates status and seats; `sp_register_event` locks the event row so the last seat cannot be taken twice
- Run `database/demo_queries.sql` in Workbench

## Not done yet
- Online payment and tickets are still the static design
