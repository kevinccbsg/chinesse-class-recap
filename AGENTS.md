# AGENTS.md

## What this repo is

A Spotify-Wrapped-style story that recaps a year of one-to-one Chinese classes (2026, on the road to HSK 2). It is a thank-you and Happy New Year gift from a student to their teacher: full-screen slides, one idea per slide. The recap is not a flashcard or study tool; that is the separate practice app at `/app/`.

### Content and tone

- The recap is about **our classes** (teacher and student together): "Our top 5 topics", "Our first class", "Our word of the year". Use "my" only for things that are clearly about the student, such as listening being hard.
- Friendly but sober, student → teacher. No hearts, no affectionate copy, no forced jokes.
- Page copy is English + Chinese (the teacher teaches in English).
- Do not put on the page: the teacher's full name or photo, the platform's branding, class prices or schedules, or the student's personal details. The optional credit line is `credit` in `src/data/recap.ts` (hidden while `null`).

## Stack

- SPA: React + TypeScript + Tailwind v4 + shadcn (radix-nova), built with Vite+ (`vp`). Use `vp` for everything (see `CLAUDE.md`).
- pnpm only: `devEngines` requires it, so `npx` fails here. Use `vp exec <bin>` or `pnpm exec <bin>`.
- Dev server is pinned to **port 5180** (`vite.config.ts`, `twd.config.json`). Port 5173 belongs to other local projects.

## Where things live

- `src/data/notes.txt`: the raw class notes, pasted as-is, imported with `?raw`.
- `src/lib/notes.ts`: parses the notes (dates, `汉字/pinyin/meaning` words, sentences) and computes the stats. The numbers on the slides come from here; never hard-code them.
- `src/data/recap.ts`: hand-picked content (topics, months, grammar, listening dialogue, credit).
- `src/components/recap/slides.tsx`: the slides. `story.tsx` handles navigation; the current slide is kept in the URL (`?slide=N`, 1-based).

### Practice app (`/app/`)

- Mobile-only PWA for the student: read a sentence or word in Spanish, type it in Chinese, see the wrong characters. UI copy is in Spanish. The tone rules above are for the recap only.
- `src/features/practice/`: `exercises.ts` (hand-written content), `check-answer.ts` (character diff), `progress.ts` (localStorage), `session.tsx` and `practice-app.tsx` (UI, current unit in `?unit=`).
- An exercise is identified by its `id` in the saved progress, which is its `answer` (`dictado:` + answer in dictations): keep answers unique, and add other valid translations as alternatives.
- Dictations reuse the grammar sentences, read by the phone's own Chinese voice (`speak.ts`, Web Speech API).
- Offline: `scripts/build-sw.mjs` runs after the build and writes `dist/app/sw.js`, which only controls `/app/`. There is no service worker in dev; use `vp run build` and `vp preview` to try it.

## Tests: TWD first

Tests use [TWD](https://twd.dev): `src/twd-tests/**/*.twd.test.ts`, flow-based (one `it()` per user flow).

**Work TWD first, TDD-style, whenever a change has visible behaviour** (new slide, changed copy, navigation, computed numbers):

1. Write or update the TWD test for the new behaviour.
2. Run it and see it fail for the expected reason.
3. Change the app until it passes.
4. Run the whole suite.

Skip the red step only when it adds nothing (pure refactors, styling tweaks, config), but keep the suite green.

Commands (dev server running on 5180):

- `vp run test:twd`: headless run with twd-cli. Use `vp exec twd-cli run --test "<name>"` to run a subset; read `.twd/report/run.json` after each run.
- `vp run lint:twd`: twd-lint over the tests.
- `vp check`: format, lint and type check.
- CI mode: `vp run dev:ci` (production mode, istanbul on), then `vp run test:ci` and `vp run collect:coverage:text`. Keep `vp dev` for writing tests.

## CI

- `.github/workflows/ci.yml`: `vp check`, twd-lint, build, then TWD headless against `dev:ci`, with a step summary (tests + coverage) and a report artifact.
- `.github/workflows/deploy.yml`: after a green CI on `main`, builds and publishes to GitHub Pages (https://kevinccbsg.github.io/chinesse-class-recap/). `base: "./"` in `vite.config.ts` keeps assets working under `/<repo>/`.
- Label a PR `record` to get video clips of its changed TWD tests (`twd-record.yml`).
- The official BRIKEV twd-cli actions are not used because they call `npx`. Use `vp exec twd-cli`.

## Conventions

- Everything written to GitHub (commits, PRs, issues) is in English.
