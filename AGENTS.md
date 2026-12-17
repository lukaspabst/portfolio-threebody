# Lukas Pabst Portfolio (lpabst.dev) — Agent & Living Brain Protocol (AGENTS.md)

## 1. Living Brain Entry Point

- Always read [`docs/000-Index.md`](./docs/000-Index.md) before modifying components, 3D orbital scenes, or portfolio data, and update it whenever modules or boundaries change.

## 2. Tech Stack & Module Boundaries

- **Stack:** React 19, TypeScript (`~5.8.2`), Vite, Tailwind CSS v4, GSAP, Three.js (`@react-three/fiber`, `@react-three/postprocessing`), and `@zen-ui-capri/system`.
- **Module Layout:**
  - `src/App.tsx`: Bilingual (`EN` / `DE`) portfolio view, category filters, timeline, and work showcase.
  - `src/cosmos/`: Three.js scene, gravitational three-body Velocity-Verlet physics, GLSL shaders, error boundary, and telemetry HUD.
  - `src/data/`: Strongly typed profile, timeline, and portfolio work entries.
  - `src/components/ImprintModal.tsx`: CH-nDSG & GDPR legal notice modal.
- **Code Quality Standards:**
  - Keep every source file `<= 800` lines.
  - Zero `any` or `as any` in TypeScript; use `unknown` with type guards, discriminated unions, and `readonly T[]`.
  - Keep source files clean of explanatory comments unless documenting a non-obvious WebGL/browser constraint.

## 3. `@zen-ui-capri/system` Consumer & Motion Rules

- Use the `obsidian-gold` theme polarity via `ZenThemeProvider` and bind all custom colors to `--zen-*` CSS custom properties (zero hardcoded hex overrides in UI components).
- Ensure interactive controls maintain accessible names, `onMouseDown` selection where applicable, `0px` horizontal overflow (`320px` to `4K`), and `0.01ms` transition collapse under `@media (prefers-reduced-motion: reduce)`.
- Maintain strict `EN` and `DE` copy parity without technical jargon or banned AI buzzwords.

## 4. Container & Security Rules

- `docker/Dockerfile` and `docker/nginx.conf` build and serve a rootless `nginxinc/nginx-unprivileged` container with strict CSP/HSTS headers and immutable `/assets/` caching.
- Never commit secrets, `.env` files, raw origin server IPs, absolute local filesystem paths, or sibling-repository files/plans.

## 5. Verification

- Run `npm run build` (`tsc --noEmit && vite build`) before finalizing any code change.
- **Keep active working-tree edits intact** unless explicitly asked to stage or commit.
