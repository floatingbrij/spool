# Spool

> Dub your videos in 30 languages, in 5 minutes. Your voice, perfectly lip-synced.

Spool is an AI video dubbing & localization platform for creators — built with Next.js 15, TypeScript, and Tailwind CSS.

## What's in the box

- **Marketing site** at `/` — hero, features, languages grid, pricing
- **Creator dashboard** at `/dashboard` — projects, new dub, voices, billing
- **End-to-end dub pipeline** — upload → transcribe → translate → voice-clone → lip-sync → deliver
- **Pluggable provider stubs** in `src/lib/providers/` — swap mocks for real APIs (OpenAI, ElevenLabs, Sync.so) without changing the pipeline
- **In-memory store** in `src/lib/db/` — replace with Postgres/Drizzle when ready

## Quick start

```powershell
npm install
npm run dev
```

Then open http://localhost:3000.

## Project structure

```
src/
  app/                    # App Router pages
    page.tsx              # Marketing landing page
    dashboard/            # Creator app
      page.tsx            # Projects list
      new/page.tsx        # New dub form
      projects/[id]/      # Project detail with live job stages
      voices/page.tsx     # Cloned voices
      billing/page.tsx    # Plans
  lib/
    types.ts              # Domain types, languages, plans
    actions.ts            # Server actions (createProjectAction)
    db/store.ts           # In-memory project store
    providers/            # Pluggable AI provider stubs
      transcribe.ts       # wire OpenAI Whisper
      translate.ts        # wire OpenAI / DeepL
      voice.ts            # wire ElevenLabs
      lipsync.ts          # wire Sync.so / Sieve
    pipeline/run.ts       # Orchestrates the full dub pipeline
```

## Wiring real providers

Each provider module exports a `mock` flag and a typed function. To go live:

1. Copy `.env.example` to `.env.local` and fill in API keys.
2. In each `src/lib/providers/*.ts`, replace the mock body with the real API call.
3. The pipeline (`src/lib/pipeline/run.ts`) does not change.

## Roadmap

- [ ] Real upload (S3 / R2 presigned URLs)
- [ ] Auth (Clerk or Auth.js)
- [ ] Postgres + Drizzle, replace `src/lib/db/store.ts`
- [ ] Stripe checkout for paid plans
- [ ] Inngest / Trigger.dev for the pipeline queue
- [ ] YouTube Data API to publish multi-language audio tracks
- [ ] Brand glossary per project (preserve channel names, sponsors)

## License

Proprietary — Spool, 2026.
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
