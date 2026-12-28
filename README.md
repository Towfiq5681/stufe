# Stufe

[Open Stufe](https://stufe-b2.vercel.app) · [Try the German alphabet](https://stufe-b2.vercel.app/learn/a1-01)

Stufe is an installable German study app that takes learners from their first words (A0) through Goethe-Zertifikat B2 preparation. A 300-day plan brings lessons, review, and speaking practice into one daily checklist.

## Features

- **48 lessons across A1–B2** with a tap-to-speak alphabet, bilingual dialogues, and checkpoints.
- **Spaced repetition** with 600 built-in flashcards, SM-2 scheduling, and CSV import for personal decks.
- **Exam preparation** with timed modules and AI rubric feedback on writing and speaking. Scores are practice estimates.
- **Live conversation** with a real-time Gemini Live voice assistant.
- **Local progress** with optional Supabase Auth and cross-device sync.
- **Editorial light and dark themes** with a saved preference and reduced-motion support.

## Stack

Next.js App Router, React, TypeScript, Tailwind CSS, Supabase Auth and Postgres, and the Google Gemini API.

## Local setup

Use Node.js 22 or 24 and npm.

```sh
git clone https://github.com/Towfiq5681/stufe.git
cd stufe
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Lessons, flashcards, and local progress work without credentials. Alphabet playback uses your browser’s speech synthesis and a German voice.

### Optional cloud and AI features

1. Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to your project URL and public client key.
2. Run the [progress migration](supabase/migrations/202612250001_user_progress.sql) in the Supabase SQL editor. Enable email sign-in and allow `http://localhost:3000/auth/callback` as an authentication redirect.
3. Set `GEMINI_API_KEY` on the server for grading and tutoring. Restart the development server and sign in. Voice practice requires microphone access.

## Checks

Run `npm run lint`, `npx tsc --noEmit`, and `npm run build` before deploying.
