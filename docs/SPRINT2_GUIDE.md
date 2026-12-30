# Sprint 2 guide

## Requirement -> kahan hai
| Requirement | Kahan |
|---|---|
| 5+ related tables | 12 tables: users, universities, departments, otp_codes, auth_audit, event_categories, organizers, events, event_registrations, saved_events, reviews, contact_messages |
| 10+ records | `npm run db:setup` demo data khud daalta hai |
| Profile view/edit, log out, refresh ke baad login | `/profile` |
| Roles | student, organizer, admin. `/admin/users` sirf admin |
| Private pages | `client/src/auth/RequireAuth.jsx`, aur server par `signedIn` / `allow` (`server/src/http.js`) |
| Core feature 1: Events | `/manage-events` (organizer, admin) |
| Core feature 2: Registrations | event page par Register, phir `/history` |
| Core feature 3: Reviews | event page ke neeche |
| Core feature 4: Contact messages | `/contact`, phir `/messages`. Admin: `/admin/messages` |
| Search aur filters | `/events`, `/manage-events`, `/history`, `/admin/users` |
| Dashboard | `/dashboard` |
| Validation, messages, delete confirmation | har form aur `client/src/components/ConfirmDialog.jsx` |

## Roles
| Kaam | student | organizer | admin |
|---|---|---|---|
| Register, save, review | haan | haan | haan |
| Event banana | nahi | haan | haan |
| Event edit/delete, attendees | nahi | sirf apne | sab |
| Review delete | apna | apna | sab |
| Users ke roles | nahi | nahi | haan |

Pehla admin banane ke liye (account pehle website par bana ho):

    npm run make-admin -- your@email.com

## Rules (viva mein pooche ja sakte hain)
- Jis event mein registrations hon wo delete nahi hota, warna logon ka data bhi chala jata.
- Seats pehle se bhari hui seats se kam nahi ho saktin (row lock ke sath check).
- Registration sirf event shuru hone se pehle cancel hoti hai.
- Review sirf registered user de sakta hai, event shuru hone ke baad, aur sirf ek. Database bhi isay composite foreign key se rokta hai: `reviews (event_id, user_id)` -> `event_registrations`.
- Contact message sirf bhejne wala edit kar sakta hai, aur sirf jab tak admin ne jawab na diya ho. Admin jawab de sakta hai ya delete kar sakta hai, lekin message badal nahi sakta.
- Har query mein `user_id = ?` ya `created_by = ?` hai, is liye link badal kar bhi doosre ka data nahi khulta.

## Demo ka order
1. Organizer: Add Event khali submit karein (errors), phir sahi event banayein, Edit karein
2. Student: event search aur filter, Register, `/history` par Edit
3. Organizer: Attendees mein student dikhayein, Delete try karein (rukega)
4. Student: registration cancel. Organizer: ab Delete chalega
5. Student: kisi **ongoing** event mein register kar ke review add, edit, delete
6. Student account se `/admin/users` kholein: "No access"
7. Admin: Dashboard aur Users

Teeno roles ek sath dikhane ke liye teen alag browsers use karein (Chrome, Edge, Incognito).
