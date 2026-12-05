# Contributing to FMUI

Thanks for helping. FMUI is a collection of React components you copy into your own project, plus the website at [fmui.dev](https://fmui.dev) that documents them.

## Setup

You need Node 22 and pnpm (the version is pinned in `package.json`).

```bash
git clone https://github.com/Kakahaja07/fmui.git
cd fmui
pnpm install
pnpm dev        # http://localhost:3000
```

## Checks

Run these before opening a pull request. CI runs the same checks.

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

## Fixing a bug

Open an issue first if the fix changes behavior or design. Small, clear fixes can go straight to a pull request. Please add or update a test when the bug can be covered by one. Component tests live next to the component, for example `src/registry/components/stepper/__tests__/`.

## Adding a component

Open a component request issue first so we can agree on scope before you build it. Then:

1. Create `src/registry/components/<slug>/<slug>.tsx` (client component, Tailwind classes, `cn` from `@/lib/utils`).
2. Add `src/components/demos/<slug>-demo.tsx`, register it in `src/components/demos/index.ts`, and give it a card width in `demoLayout`.
3. Add the docs entry in `src/content/components/index.ts`.
4. Add the catalog entry in `src/data/components.ts` with `available(...)`, or `preview(...)` while it is still being polished.
5. Run `pnpm test` to verify the catalog invariants, then `pnpm build`. Every component page reads its Code tab from the real file listed in `sourceFiles`, so a missing file fails the build.

## Component guidelines

- One component, one file where possible. Users copy the source, so keep imports to the shared primitives and the libraries already in `package.json`.
- Keyboard and screen reader support is part of the component, not an add-on.
- Respect reduced motion.
- Transitions should feel fast. Most run under 250ms.

## Pull requests

Keep each pull request to one change. Describe what changed, link the issue it closes, and say how you checked it. Screenshots or a short clip help for visual changes.
