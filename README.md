# NIKA AI — Login Foundation
Structure: `public/js/{config,firebase,services,character,ui,home}`. Home is a placeholder in `js/home/`.

## Setup (manual)
1. Firebase Console: create project (Spark), add Web app, paste config into `public/js/firebase/firebase.config.js`.
2. Authentication > Sign-in method: enable Email/Password ONLY. Do not add any signup UI.
3. Set `AUTH_EMAIL_DOMAIN` in `js/config/app.config.js` (e.g. `nika-admin.local`). Create admin user: email `<yourID>@<domain>` + strong password. Login ID = `<yourID>`.
4. Copy the admin UID into `firestore.rules`. Create Firestore (production mode).
5. Set `ADMIN_WHATSAPP_NUMBER` (digits with country code).
6. Optional App Check: register reCAPTCHA v3, put site key in firebase.config.js, enable in Console.
7. Optional hardening: Authentication > Settings > disable user signups.

## Character
Switch `CHARACTER_MODE` to `"image"` — uses `assets/character.jpg` (replace file). Auth code is untouched.

## Deploy (after your approval)
```
npm i -g firebase-tools && firebase login && firebase use <project-id>
firebase deploy --only hosting,firestore:rules
```
GitHub: `git init && git add . && git commit -m init && git remote add origin <url> && git push -u origin main`. No secrets are in the repo.

## Limits
Client-only apps are not immune to attacks. Real protection = Firebase Auth + Security Rules (+ App Check). Soft login throttle is in-memory; Firebase also throttles server-side. Stronger rate limiting needs Cloud Functions (Blaze plan).
