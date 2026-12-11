<!--VITE PLUS START-->

# Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, and it invokes Vite through `vp dev` and `vp build`. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

Docs are local at `node_modules/vite-plus/docs` or online at https://viteplus.dev/guide/.

## Built-in Commands vs Scripts

`vp <name>` runs a built-in command. `vp run <name>` runs a `package.json` script or a `vite.config.ts` task. Scripts cannot overwrite built-ins, so `vp dev` and `vp run dev` may do different things. Check `package.json` and `vite.config.ts` first, and run `vp run <name>` when the project defines a script or task with that name.

## Tool Versions

Run `vp toolchain` to show versions and relationships in the active Vite+
release. Add a tool name to select part of the graph. For example, run
`vp toolchain vite`. Use `--global` to ignore the local `vite-plus` package. Use
`vp why <package>` to show the package-manager dependency graph.

## Review Checklist

- [ ] Run `vp install` after pulling remote changes and before getting started.
- [ ] Run `vp check` and `vp test` to format, lint, type check and test changes.
- [ ] Check if there are `vite.config.ts` tasks or `package.json` scripts necessary for validation, run via `vp run <script>`.
- [ ] If setup, runtime, or package-manager behavior looks wrong, run `vp env doctor` and include its output when asking for help.

<!--VITE PLUS END-->

# Project notes

- Spotify-Wrapped-style recap of Chinese classes (gift for the teacher). SPA: React + Tailwind v4 + shadcn (radix-nova).
- Dev server is pinned to **port 5180** (`vite.config.ts`, `twd.config.json`). Port 5173 is used by other local projects.
- Content: raw class notes in `src/data/notes.txt` (pasted as-is from the user's notes, imported with `?raw`). `src/lib/notes.ts` parses them (dates, `汉字/pinyin/meaning` words, sentences) and computes the stats; hand-curated slide content lives in `src/data/recap.ts`. Slides: `src/components/recap/slides.tsx`. Current slide is kept in the URL (`?slide=N`, 1-based).
- Page copy is in English + Chinese (the teacher teaches in English). Tone: student → teacher, friendly but sober (no hearts).
- Tests use TWD (twd.dev): files `src/twd-tests/**/*.twd.test.ts`. Run with the dev server up: `vp run test:twd`; lint tests with `vp run lint:twd`.
- CI: `.github/workflows/ci.yml` (vp check, twd-lint, build, TWD headless + step summary + report artifact). Label a PR `record` to get video clips of its changed TWD tests (`twd-record.yml`). Official BRIKEV twd-cli actions are NOT used: they call `npx`, which fails here because `devEngines` requires pnpm. Use `vp exec twd-cli`.
