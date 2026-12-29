# Sprint 1 guide (demo se pehle)

## 1. Project chalana
Command Prompt mein, `pakuni-events` folder ke andar:

    npm run setup
    copy server\.env.example server\.env

Agar aap ke paas purani `server\.env` hai to `copy` na chalayein; purani file hi yahan rakh dein.
`server\.env` mein `DB_PASSWORD` aur `JWT_SECRET` (32+ random characters) set karein, phir:

    npm run db:setup
    npm run check
    npm run dev

`npm run check` batata hai ke MySQL, Google aur email mein se kya ready hai aur kya baqi hai.

## 2. Google sign-in (Client ID)
1. https://console.cloud.google.com par project banayein: `PakUni Events`
2. **Google Auth Platform > Get started**: app name, apni email, Audience = **External**
3. **Audience > Test users**: jis Gmail se demo dena hai wo add karein
4. **Clients > Create client > Web application**. *Authorized JavaScript origins* mein dono add karein:
   - `http://localhost`
   - `http://localhost:5173`
5. Client ID copy kar ke `server\.env` mein likhein:

       GOOGLE_CLIENT_ID=xxxx.apps.googleusercontent.com

6. Gmail se demo dena hai to yeh line khali karein, warna sirf `.edu.pk` accounts chalenge:

       ALLOWED_EMAIL_SUFFIX=

7. `npm run dev` dobara chalayein aur http://localhost:5173/sign-in kholein.

## 3. Asli verification email (Gmail SMTP)
1. Google Account > Security > **2-Step Verification** on karein
2. https://myaccount.google.com/apppasswords se App Password banayein
3. `server\.env` mein:

       SMTP_HOST=smtp.gmail.com
       SMTP_PORT=587
       SMTP_USER=your@gmail.com
       SMTP_PASS=16 letter app password, without spaces

Email fail ho jaye (maslan campus Wi-Fi block kare) to code VS Code ke terminal mein `[DEV MODE]` ke sath aa jata hai.

## 4. Git aur GitHub
github.com/new par **empty** repo banayein: `pakuni-events` (README add na karein). Phir:

    git init -b main
    git config user.name "YOUR NAME"
    git config user.email "YOUR GITHUB EMAIL"
    git add .
    git status
    git commit -m "Sprint 1: sign up, sign in, Google auth, email verification"
    git remote add origin https://github.com/YOUR_USERNAME/pakuni-events.git
    git push -u origin main

`git status` mein `server/.env` nazar **nahi** aani chahiye. Us mein passwords hain.

## 5. Screens
- Google Stitch ka original export: `stitch_original/`
- Chalti hui app ki screens: `docs/screens/` (Figma mein chahiye hon to PNG files drag kar dein)

## 6. Demo ka order
1. `npm run check`, phir `npm run dev`
2. Sign up > email ka code > verify > sign in > profile
3. Sign out > Google se sign in
4. MySQL Workbench mein data dikhayein:

       USE pakuni_events;
       SELECT user_id, full_name, email, is_verified, google_sub, LEFT(password_hash, 7) AS hash FROM users;
       SELECT u.email, a.action, a.created_at FROM auth_audit a JOIN users u USING (user_id) ORDER BY a.audit_id DESC;

5. GitHub repo kholein
