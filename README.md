# Learnify — Interactive Learning with Clickstream Analytics

A simple learning website where users register and log in as learners. The site offers interactive text, video, and quiz content. All user activity (clicks, page views, video actions, quiz attempts, etc.) is tracked and stored as clickstream data in a database (Firebase Firestore).

- Tech stack: Next.js 14 (App Router) + React + TypeScript + Firebase Auth + Firestore
- Hosting: Vercel (free tier)
- Version control: Git + GitHub

## Features

- Email/password registration and login (Firebase Auth)
- Learning module with:
  - Text content
  - HTML5 video player with play/pause/seek/end event tracking
  - Single-question quiz with correctness feedback and attempt tracking
- Clickstream tracking for:
  - Page views
  - Clicks (capturing label/text)
  - Video events
  - Quiz attempts
- All events stored in Firestore with fields: eventType, metadata, uid, ts (server timestamp), userAgent, path

## Local development

1. Create a Firebase project from console.firebase.google.com
   - Enable Authentication > Sign-in method > Email/Password
   - Create Firestore database (Start in production mode)
2. Get the web app config (Project settings > Your apps > Web app) and set these env vars:

```
# .env.local
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

3. Install and run:

```
npm install
npm run dev
```

Open http://localhost:3000

## Deploy to Vercel (free)

You can deploy without local hosting using GitHub + Vercel importing.

1. Push this repo to GitHub.
2. In Vercel, click "New Project" and import the GitHub repo.
3. Set the same env vars from your Firebase config in Vercel Project Settings > Environment Variables:
   - NEXT_PUBLIC_FIREBASE_API_KEY
   - NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
   - NEXT_PUBLIC_FIREBASE_PROJECT_ID
   - NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
   - NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
   - NEXT_PUBLIC_FIREBASE_APP_ID
4. Add a secure token for CSV exports:
   - CLICKSTREAM_EXPORT_TOKEN=choose-a-strong-random-string
5. Deploy. Vercel will build Next.js and host it globally.

Alternative hosting: Firebase Hosting or Render (static) will also work.

You can deploy without local hosting using GitHub + Vercel importing.

1. Push this repo to GitHub.
2. In Vercel, click "New Project" and import the GitHub repo.
3. Set the same env vars from your Firebase config in Vercel Project Settings > Environment Variables:
   - NEXT_PUBLIC_FIREBASE_API_KEY
   - NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
   - NEXT_PUBLIC_FIREBASE_PROJECT_ID
   - NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
   - NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
   - NEXT_PUBLIC_FIREBASE_APP_ID
4. Deploy. Vercel will build Next.js and host it globally.

Alternative hosting: Firebase Hosting or Render (static) will also work.

## Firestore security rules (recommended)

In Firebase console > Firestore > Rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /clickstream/{docId} {
      allow create: if request.time < timestamp.date(9999, 1, 1);
      // Optionally restrict to authenticated users only:
      // allow create: if request.auth != null;
      allow read: if false; // prevent public reads of analytics
    }
  }
}
```

Note: Allowing all creates enables anonymous clicks; switch to auth-only if you require login.

## CSV export (backend-like logs)

- Secure API endpoint: GET /api/clickstream?format=csv&limit=1000
  - Requires header Authorization: Bearer ${CLICKSTREAM_EXPORT_TOKEN}
- Returns text/csv with columns similar to backend logs: Time, Event context (path), Component, Event name, Description, Origin, IP address, uid, path, userAgent, metadata
- Admin page shortcut: /admin/export lets you paste the token and download a CSV file.

Example PowerShell command:

```
$Headers = @{ Authorization = "Bearer $Env:CLICKSTREAM_EXPORT_TOKEN" }
Invoke-WebRequest -Uri "https://<your-vercel-domain>/api/clickstream?format=csv&limit=1000" -Headers $Headers -OutFile clickstream.csv
```

## Data schema example

clickstream document example:

```
{
  eventType: 'quiz_attempt',
  metadata: { quizId: 'quiz_hello_la', selected: 0, isCorrect: true },
  uid: 'firebase-uid-or-null',
  ts: <server timestamp>,
  userAgent: 'Mozilla/5.0 ...',
  path: '/learn'
}
```

## Demo video and presentation

- RECORDING: Use any screen recorder (e.g., OBS, Loom, Xbox Game Bar on Windows: Win+Alt+R) to record:
  1) Register and login
  2) Open the Learn page (page_view logged)
  3) Play, pause, seek video (events logged)
  4) Attempt quiz (correct and incorrect)
  5) Show Firestore clickstream collection
- PRESENTATION: See PRESENTATION.md for a ready-to-present outline.

## Repo structure

- app/ — Next.js App Router pages
- components/ — UI and providers
- lib/ — Firebase and tracking utilities

## Notes

- This project intentionally logs events on the client for simplicity. For stricter data control, route events via a Next.js API route and validate server-side.
- Firebase web config uses public keys; protect Firestore writes with rules if you need authentication-only logging.
