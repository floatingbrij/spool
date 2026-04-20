# Spool — Copilot Instructions

Spool is an AI video dubbing & localization platform for creators built with Next.js 15 (App Router), TypeScript, Tailwind CSS, and shadcn/ui.

## Architecture
- `src/app` — App Router pages and API routes
- `src/components` — UI components (shadcn/ui based)
- `src/lib` — utilities, types, pipeline orchestration
- `src/lib/providers` — pluggable AI provider stubs (transcribe, translate, voice, lipsync)
- `src/lib/db` — in-memory store (swap for real DB later)

## Conventions
- All AI provider modules export a typed function and a `mock` flag; pipeline runs end-to-end with stubs.
- Server Actions for mutations; route handlers for webhooks.
- Use `@/` import alias.
- Tailwind v4 + CSS variables for theming.

## Pipeline
upload → transcribe → translate → voice-clone/TTS → lip-sync → deliver. Each step is an idempotent function in `src/lib/pipeline`.
