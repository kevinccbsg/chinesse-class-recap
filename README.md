# 中文 recap 2026

A Spotify-Wrapped-style recap of my 2026 Chinese classes, on the road to HSK 2.

The stats (classes, words, sentences, word of the year) are computed from my raw class notes in `src/data/notes.txt`; the rest of the slide copy lives in `src/data/recap.ts`.

There is also a small practice app at [`/app/`](https://kevinccbsg.github.io/chinesse-class-recap/app/): sentences and words from class, from Spanish into Chinese. It is made for phones, works offline and saves the progress in the browser.

## Stack

- [Vite+](https://viteplus.dev) (`vp`) · React · TypeScript · Tailwind CSS v4 · shadcn/ui
- Tests: [TWD](https://twd.dev)

## Development

```bash
vp install
vp dev            # http://localhost:5180
vp check          # format, lint, type check
vp run test:twd   # TWD tests (dev server must be running)
vp run build
```
