<h1><img src="./src/app/icon.svg" width="48" height="48" align="absmiddle" alt=""> Stufe</h1>

Stufe is an installable German learning PWA that takes you from your first words (A0) to Goethe-Zertifikat B2 preparation.

[**Live App**](https://stufe-b2.vercel.app) · [**Try A1.1 Alphabet**](https://stufe-b2.vercel.app/learn/a1-01)

## Stufe v2.0

A study session can start with a lesson, move into a spoken roleplay, and finish with a short review of the mistakes you just made.

- **[Fehlerbuch](https://stufe-b2.vercel.app/review?tab=mistakes)** collects missed words, case endings, verb forms, and sentence patterns. Smart Fix drills up to ten active mistakes at a time. Optional adaptive coaching brings weak spots into tutor replies and live conversations.
- **[Diktat](https://stufe-b2.vercel.app/practice?tab=read-listen&mode=dictation)** compares your answer word by word across 40 listening traps. **[Shadowing](https://stufe-b2.vercel.app/practice?tab=read-listen&mode=shadowing)** pairs 24 reference lines with local recordings for side-by-side playback.
- **[Voice missions](https://stufe-b2.vercel.app/practice?tab=tutor)** cover 12 real-life situations, from ordering in a bakery to handling a project delay. AI post-call scorecards track three objectives, suggest natural expressions, and let you save corrections to Fehlerbuch.
- **[Fortschritt](https://stufe-b2.vercel.app/roadmap)** shows a 90-day cobalt activity heatmap and six skill bars under Analytics. The weighted B2 readiness score suggests what to study next. It measures practice progress, not the probability of passing.
- **Offline study** uses a versioned service worker to cache all five core routes and visited lessons. Open the app online first. Progress stays local while disconnected and syncs on reconnect for signed-in users. Authentication and AI features need a connection.
- **Interaction design** extends the original CSS-only approach described below with `motion/react` springs for shared indicators, moving sentence chips, and the voice drawer. Reduced-motion preferences are respected.

### Backups and Anki

In **Today → Study settings**, export a dated JSON backup of saved study progress. This includes drafts, custom cards, review schedules, Fehlerbuch, lessons, missions, exams, and daily logs. Keep the file private. Restore validates the file before asking for confirmation. Confirming replaces current progress, including synced history when signed in. Export the current state first if you want to keep it.

In **Review → Deck manager**, filter by level, theme, or search before selecting **Export Anki (.tsv)**. Select **Custom & AI cards** for only your own cards. The UTF-8 export includes all matches across pages. In Anki, choose Tab as the separator and map the three columns to Front, Back, and Tags. The file has no header row. Use JSON to retain Stufe scheduling history.

## Core capabilities

| Workspace | What you can do |
| --- | --- |
| [Learn](https://stufe-b2.vercel.app/learn) | Work through **48 A1–B2 lessons** with 103 grammar and reference tables, 202 bilingual dialogue lines, 500+ `de-DE` pronunciation buttons, and 144 checkpoint questions. Tap the 30 alphabet tiles (A–Z, Ä, Ö, Ü, ß) to hear each letter. Each lesson links to a thematic pack, a passage, and an active drill. Four B2 playbooks cover reading, listening, writing, and speaking. |
| [Review](https://stufe-b2.vercel.app/review) | Review **2,400 A1–B2 flashcards across 10 themes** with SM-2 scheduling, noun gender badges, a **Test gender** mode, and 126 hints on which case a preposition takes. Filter the study queue and Deck Manager by level and theme, import RFC 4180 CSV, or generate **10 cards on a topic** with AI and automatic duplicate detection. |
| [Active Production Gym](https://stufe-b2.vercel.app/practice?tab=drills) | Complete **40 cloze drills** with multiple choice or typed answers, arrange **40 sentences** in Sentence Builder, and practice **60 irregular verbs across 180 forms**. Generate more grammar drills by level and topic with AI. |
| [Read & Listen](https://stufe-b2.vercel.app/practice?tab=read-listen) | Study **24 graded passages with 96 questions**. Hide the transcript for listening practice, check evidence for each answer, and add glossary words to your deck. Generate new passages with AI. |
| [Output Lab](https://stufe-b2.vercel.app/practice?tab=output) | Write or record responses to **16 Goethe-style tasks**. AI writing and speaking graders provide rubric feedback and practice estimates. |
| [Exams](https://stufe-b2.vercel.app/practice?tab=exams) | Take **4 interactive CEFR mock exams** covering A1, A2, B1 Gate, and Goethe B2. Review **58 reading and listening questions**, score writing and speaking, and track each module separately. |
| **Voice assistant** | Open the real-time **Gemini Live** voice assistant from any study page. Choose **Deutsch only** for conversation or **English** for explanations with German examples. |
| [Today](https://stufe-b2.vercel.app/) and [Roadmap](https://stufe-b2.vercel.app/roadmap) | Resume your next lesson, open its vocabulary pack or passage, and take a mock exam after each level. Compare earned progress with calendar pace on the **300-day CEFR Transit Rail**. Check off stage gates and run focus timers that recalculate from wall-clock deadlines on `visibilitychange`. |
| **Interface** | Install the PWA on your home screen. Light is the default. Switching to Dark uses a radial View Transition and respects reduced-motion preferences. |

## Architecture and security

- **Frontend** — Next.js App Router, React, TypeScript, and Tailwind CSS. CSS and the browser View Transition API handle motion without an animation library.
- **Server-side AI** — `GEMINI_API_KEY` stays on the server. [`/api/ai`](./src/app/api/ai/route.ts) verifies the Supabase JWT before parsing the body, limits each user to 20 requests per 10 minutes per server instance, and calls `gemini-3.5-flash-lite`.
- **Live audio** — [`/api/ai/live-token`](./src/app/api/ai/live-token/route.ts) issues a single-use ephemeral token. The browser streams PCM audio directly to Google over a WebSocket using `gemini-live-1`. Barge-in lets you interrupt a spoken reply.
- **Offline-first progress** — Study without an account and save progress in `localStorage`. Optional Supabase Auth and Postgres sync use Row-Level Security (RLS) to restrict each user to their own `public.user_progress` row.

## Local setup

Use Node.js 22 or 24 and npm.

```bash
git clone https://github.com/Towfiq5681/stufe.git
cd stufe
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Local study works without credentials. For pronunciation, install a German speech voice on your device.

### Optional sync and AI coaching

Copy [`.env.example`](./.env.example) to `.env.local` and set the values for the features you want.

| Variable | Value |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase publishable or anonymous client key |
| `GEMINI_API_KEY` | Server-only Google Gemini API key for signed-in AI features |

Enable email/password sign-in in Supabase and allow `http://localhost:3000/auth/callback` as a redirect URL. Run the SQL below in the Supabase SQL Editor, restart the dev server, and sign in. Voice practice also requires microphone access.

<details>
<summary>Supabase SQL setup (table, RLS & grants)</summary>

This setup splits the [repository migration](./supabase/migrations/202612250001_user_progress.sql) into separate read, insert, and update policies. The timestamp trigger prevents an older device snapshot from overwriting newer progress.

```sql
begin;

create table if not exists public.user_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null check (jsonb_typeof(payload) = 'object'),
  updated_at timestamptz not null default now()
);

alter table public.user_progress enable row level security;
revoke all on public.user_progress from public, anon, authenticated;
grant select, insert, update on public.user_progress to authenticated;

drop policy if exists "Own study progress" on public.user_progress;
drop policy if exists "Read own progress" on public.user_progress;
drop policy if exists "Insert own progress" on public.user_progress;
drop policy if exists "Update own progress" on public.user_progress;

create policy "Read own progress" on public.user_progress
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Insert own progress" on public.user_progress
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Update own progress" on public.user_progress
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create or replace function public.check_progress_timestamp()
returns trigger language plpgsql set search_path = '' as $$
begin
 if new.updated_at < old.updated_at or
    (new.updated_at = old.updated_at and new.payload <> old.payload) then
    raise exception 'Progress changed on another device';
 end if;
 return new;
end;
$$;
drop trigger if exists check_progress_timestamp on public.user_progress;
create trigger check_progress_timestamp before update on public.user_progress
 for each row execute function public.check_progress_timestamp();
commit;
```

</details>

## Verification

```bash
node scripts/validate-vocab.mjs
npm run lint
npx tsc --noEmit
npm run build
```

## License

Copyright © 2026 MD Towfiq Hassan. All rights reserved. Source code is publicly visible for portfolio review only and may not be copied, redistributed, or used commercially without written permission. See [LICENSE](./LICENSE).
