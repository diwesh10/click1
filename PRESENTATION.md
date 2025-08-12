# Learnify — Presentation

1. Problem & Goal
   - Build a learning website with registration/login
   - Offer interactive content (text, video, quizzes)
   - Track user activity (clickstream) to a database
   - Deploy on free hosting

2. Architecture
   - Next.js (React, App Router)
   - Firebase Auth (email/password)
   - Firestore for clickstream events
   - Vercel for hosting

3. Data Model
   - clickstream collection with fields: eventType, metadata, uid, ts, userAgent, path

4. Event Coverage
   - Page views (TrackOnRender)
   - Clicks (document-level capture)
   - Video: play, pause, seek, ended
   - Quiz attempts (selected, correctness)

5. Security & Privacy
   - Only create allowed for clickstream (no public read)
   - Option to restrict writes to authenticated users

6. Demo Flow
   - Register → Login → Learn page
   - Interact with video & quiz
   - Show Firestore entries in console

7. Deployment
   - Push to GitHub → Import to Vercel → Set Firebase env vars → Deploy

8. Future Work
   - Multi-lesson curriculum, richer quizzes
   - Server-side event validation & batching
   - Export to BigQuery for analytics
