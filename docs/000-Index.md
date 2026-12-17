# Portfolio Living Brain (`000-Index`)

Interactive developer portfolio for Lukas Pabst (`https://lpabst.dev`), built with React 19, TypeScript, Vite, Tailwind CSS v4, GSAP, Three.js (`@react-three/fiber`), and `@zen-ui-capri/system`.

## Architecture Topology

```mermaid
flowchart TD
  Main["src/main.tsx\nZenThemeProvider (obsidian-gold)"] --> App["src/App.tsx\nBilingual EN/DE Shell, Work Filter & Dossier"]
  App --> Data["src/data/*\natelierTypes.ts · atelierProfile.ts · atelierWorks.ts"]
  App --> Imprint["src/components/ImprintModal.tsx\nCH-nDSG & GDPR Legal Notice"]
  App --> Boundary["src/cosmos/CosmosErrorBoundary.tsx\nWebGL Fault Isolation"]
  Boundary --> Canvas["src/cosmos/ZenCosmosCanvas.tsx\nR3F Scene + Bloom Post-Processing"]
  Canvas --> Physics["src/cosmos/threeBodyPhysics.ts\n12-Substep Symplectic Velocity-Verlet"]
  Canvas --> Shaders["src/cosmos/cosmosShaders.ts\nSolar Photosphere, Corona & Trisolaris GLSL"]
  Canvas --> Hud["src/cosmos/ZenTelemetryHud.tsx\n3D Raycast Live Telemetry Reticle"]
```

## Module Map

- [src/main.tsx](../src/main.tsx) — React 19 root mount with `ZenThemeProvider` and `@zen-ui-capri/system/tokens.css`.
- [src/App.tsx](../src/App.tsx) — Bilingual (`EN` / `DE`) portfolio view, project category filter, sticky `<ZenDossierPanel />`, career timeline, and Web Audio lo-fi controller.
- [src/components/ImprintModal.tsx](../src/components/ImprintModal.tsx) — Swiss/EU imprint and cookie-free privacy disclosure modal.
- [src/cosmos/ZenCosmosCanvas.tsx](../src/cosmos/ZenCosmosCanvas.tsx) — Interactive Three.js scene wiring solar/planetary meshes, scroll-coupled time dilation, and pointer raycasting.
- [src/cosmos/threeBodyPhysics.ts](../src/cosmos/threeBodyPhysics.ts) — Gravitational three-body Velocity-Verlet integrator and planetary bolometric/tidal flux solver.
- [src/cosmos/cosmosShaders.ts](../src/cosmos/cosmosShaders.ts) — Procedural GLSL shaders for stellar granulation, corona streamers, planetary terrain/lava rifts, and Airy-disk starfield.
- [src/cosmos/ZenTelemetryHud.tsx](../src/cosmos/ZenTelemetryHud.tsx) — Zero-React-rerender imperative HUD reticle and accessible keyboard telemetry inspector.
- [src/cosmos/CosmosErrorBoundary.tsx](../src/cosmos/CosmosErrorBoundary.tsx) — Error boundary isolating WebGL context creation failures so page content always renders.
- [src/data/atelierData.ts](../src/data/atelierData.ts) — Barrel exporting typed profile, timeline, and project entries from `atelierTypes.ts`, `atelierProfile.ts`, and `atelierWorks.ts`.
- [docker/Dockerfile](../docker/Dockerfile) & [docker/nginx.conf](../docker/nginx.conf) — Rootless `nginxinc/nginx-unprivileged:1.27-alpine` container (`101:101`) with `^~ /assets/` immutable caching, CSP/HSTS headers, and RFC 9116 `security.txt`.
