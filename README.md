# GDGC Khazana — Web Development Roadmap

A curated Google Developer Groups on Campus (GDGC) private full-stack learning portal. Its UI is deliberately not the security boundary: Firebase Auth identifies the user; Firestore Rules decide whether the user may read curriculum data.

## Start locally

1. Copy `.env.example` to `.env` and fill in a Firebase web-app configuration.
2. Run `npm install`, then `npm run dev`.
3. In Firebase Authentication, enable Email/Password sign-in.
4. Deploy `firestore.rules` using the Firebase CLI: `firebase deploy --only firestore:rules`.

## Secure data model

`roadmap/{moduleId}` contains every private module, lesson, task, and resource. Do not place this content in `src/` for production. `src/roadmapSeed.js` is an import template only; seed it once via an administrator-only script or the Firestore console, then remove it from the built app.

`winners/{normalized-email}` contains `{ name, email, competition, task, active }`. A winner can get only the document keyed with the email in their Firebase token. Admins may manage the collection. `progress/{uid}` belongs only to that Firebase UID.

## Admin authorization

Set the `admin: true` Firebase custom claim with the Admin SDK in a trusted environment (Cloud Functions or a one-time secure script). Never set it from the browser and never compare an email address in React to decide who is an admin. Force token refresh or sign out/in after applying the claim.

## Deploy

Build with `npm run build`, deploy `dist` to Firebase Hosting, and deploy rules separately. Before launch, test with the Firestore Rules Emulator: an active winner can read `roadmap` and only their `progress`; a signed-in non-winner cannot read either; an admin can administer both. Firestore Rules do not protect screenshots, which is why the UI includes a per-user watermark as a deterrent.
