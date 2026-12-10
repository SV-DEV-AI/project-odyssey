# PROJECT ODYSSEY — CHANGELOG

All notable planning and engineering milestones for Project Odyssey are documented here.

---

## [Phase 03] - 2026-12-10 — Character Controller & Camera Mechanics
### Added
- `src/hooks/useCharacterInput.ts`: Ref-based keyboard input manager supporting WASD, Arrow keys, `Shift` (run), and `Space` (jump), with scroll-prevention for gameplay keys, text-entry-only guards, and automatic key reset on blur/visibility/unmount.
- `src/lib/cameraConfig.ts`: Reusable third-person follow camera configuration (`FOLLOW_CAMERA_CONFIG`) and extensible sector presets (`WORLD_CAMERA_PRESETS`) for Arrival, Production District, Beyond, and Connect Station.
- `src/components/experience/CharacterModel.tsx`: Procedural humanoid explorer silhouette (midnight-navy & brushed-gold accents) with ref-driven procedural walk/run/jump limb animation and unmount disposal.
- `src/components/experience/CharacterController.tsx`: Camera-relative XZ movement, normalized diagonals, smooth acceleration/deceleration, smooth yaw rotation, single-jump gravity, and monolith/plaza boundary collision.
- `src/components/interface/ControlsGuide.tsx`: Compact desktop gameplay controls overlay (`W A S D`, `Arrow Keys`, `Shift`, `Space`).
### Changed / Fixed
- Upgraded `CameraRig.tsx` to smooth third-person character following with floor-clipping guard, monolith occlusion guard, sector preset switching, and optional pointer-drag orbit (no pointer lock).
- Fixed `ExperienceCanvas.tsx` `frameloop` so `prefers-reduced-motion` no longer freezes gameplay (`frameloop={isActive ? "always" : "demand"}`), added pointer-click button blur in `Navbar.tsx` and `ExperienceBoundary.tsx`, and added dev-only live movement diagnostics in `ExperienceManager.tsx`.

## [Phase 02.2] - 2026-12-10 — Final WebGL2 Canvas Initialization Fix
### Fixed
- Replaced the temporary `<canvas>` WebGL2 probe + `WEBGL_lose_context` call in `src/lib/webgl.ts` with a zero-context-creation API check (`checkWebGL2Support`).
- Allowed React Three Fiber (`ExperienceCanvas`) to create the single WebGL2 context directly inside `<ErrorBoundary>` using `powerPreference: "default"`.
- Separated WebGL2 API support detection from Three.js renderer initialization status (`ExperienceManager` / `ExperienceBoundary`) while preserving the 2D fallback and private production diagnostics.

## [Phase 02.1] - 2026-12-10 — WebGL2 Runtime Diagnostic & Stabilization
### Fixed / Added
- Enhanced `src/lib/webgl.ts` (`detectWebGL2`) to probe `webgl2` with `high-performance` first and fall back to default `powerPreference` before reporting WebGL2 unavailable, plus WebGL1-only detection.
- Passed the verified `powerPreference` from `detectWebGL2()` into `ExperienceCanvas` so Three.js uses the exact context options that succeeded.
- Added development-only (`NODE_ENV === "development"`) diagnostic overlays in `ExperienceManager` and `FallbackOverview` showing WebGL2 availability, context creation result, renderer initialization status, and fallback reason while keeping internal diagnostics hidden in production.

## [Phase 02] - 2026-12-10 — Three.js & 3D Rendering Foundation
### Added
- Installed exact pinned 3D dependencies: `three@0.187.0`, `@react-three/fiber@9.8.2`, `@react-three/drei@10.7.9`, and `@types/three@0.187.0` using `B:\npm-cache` and `B:\tmp`.
- Added `transpilePackages: ["three", "@react-three/drei"]` in `next.config.ts`.
- Implemented client-only 3D rendering architecture under `src/components/experience/`:
  - `ExperienceManager.tsx` (`next/dynamic` with `ssr: false`, `visibilitychange` pause, non-blocking telemetry overlay)
  - `ExperienceCanvas.tsx` (R3F `<Canvas>`, `dpr`, `ACESFilmicToneMapping`, `frameloop` pause on inactive/reduced-motion, clean unmount `webglcontextlost` handling)
  - `ExperienceScene.tsx`, `CameraRig.tsx` (perspective presets per sector, zero per-frame allocations), `SceneLighting.tsx` (shadow-free key/rim/hemisphere), `SceneEnvironment.tsx` (obsidian plaza, gold accents, fog, disposal on unmount), and `PerformanceMonitor.tsx` (ref-based 1Hz sampling + adaptive DPR).
- Updated `ExperienceBoundary.tsx` to integrate `ExperienceManager` alongside semantic HTML sector controls and 2D fallback/Recruiter Overview.
- Verified `tsc --noEmit`, `eslint`, `next build`, and browser runtime/resize/unmount-remount/mobile checks (`14 calls`, `8 geo`, no geometry leak).

## [Phase 01] - 2026-12-10 — Application Foundation & Scaffold
### Added
- Configured `B:\npm-cache` and `B:\tmp` to prevent `C:` drive `ENOSPC`.
- Initialized Next.js `16.5.1` (App Router), React `19.3.1`, TypeScript `5.8.3` (strict), Tailwind CSS `4.3.5`, ESLint `10.16.0`, Zustand `5.1.0`, and Motion `15.0.2` with exact pinned versions and `package-lock.json`.
- Created design tokens (`src/app/globals.css`), root layout with Google Fonts and SEO metadata (`src/app/layout.tsx`), `error.tsx`, `not-found.tsx`, `LoadingScreen`, `Navbar`, `ActionButton`/`ActionLink`, `ErrorBoundary`, `FallbackOverview`, and `ExperienceBoundary` (WebGL2 capability detection + 2D fallback).
- Populated typed content modules (`src/types/portfolio.ts`, `src/data/profile.ts`, `src/data/projects.ts`, `src/data/experience.ts`, `src/data/worlds.ts`) using only verified `CONTENT_INVENTORY.md` facts (holding pending internship dates, unverified claims, 4 unattributed certifications, email, resume link, and production domain unpublished).
- Verified `tsc --noEmit`, `eslint`, `next build`, and runtime/responsive/404 checks on `localhost:3000`.

## [Phase 00 - Rev 1] - 2026-12-10 — Audit Review & Corrections
### Changed / Verified
- Re-verified all 16 package versions directly against `https://registry.npmjs.org/<pkg>/latest` (`npm` `12.2.3`, `next` `16.5.1`, `react` `19.3.1`, `react-dom` `19.3.1`, `typescript` `7.0.2`, `three` `0.187.0`, `@types/three` `0.187.0`, `@react-three/fiber` `9.8.2`, `@react-three/drei` `10.7.9`, `@react-three/rapier` `2.2.0`, `@react-three/postprocessing` `3.2.2`, `zustand` `5.1.0`, `gsap` `3.15.1`, `motion` `15.0.2`, `tailwindcss` `4.3.5`, `@tailwindcss/postcss` `4.3.5`).
- Investigated `npm` version discrepancy (`11.8.0` vs `11.18.0`): confirmed local `npm -v` (`C:\Program Files\nodejs\npm.ps1`) is `11.18.0` and registry latest is `12.2.3`.
- Documented root causes of earlier `npm view` failures (`--json` string-vs-object parsing and `C:` drive `ENOSPC`) and added safe `B:` drive `npm-cache` / `TEMP` configuration to `TECH_STACK.md` and `DEVELOPMENT_ROADMAP.md`.
- Flagged Shineora internship date discrepancy (`Aug 2025 – Dec 2025` vs `November 2025 – January 2026`) as `[PENDING USER CONFIRMATION]` in `CONTENT_INVENTORY.md`.
- Marked unsupported performance/conversion claims as `[UNVERIFIED]`, marked 4 unattributed certifications as `[UNPUBLISHED UNTIL CONFIRMED]`, and marked production domain & downloadable resume link as `[PENDING USER CONFIRMATION]`.
- Preserved `ARCHITECTURE.md` unchanged.

## [Phase 00] - 2026-12-10 — Master Technical Audit & Planning
### Added
- Verified workspace (`B:\projects\project Odyssey`), Node `v22.18.0`, npm `11.18.0`, Git `2.53.0.windows.3`, and disk space (`B:` 314.92 GB free; flagged `C:` 0.07 GB free).
- Completed read-only inspection of existing portfolio (`https://portfolio-neon-nu-yqe0jgek8d.vercel.app/`).
- Audited npm package versions and peer dependencies for Next.js 16.5.1, React 19.3.1, R3F 9.8.2, Drei 10.7.9, Rapier 2.2.0, Three 0.187.0, Zustand 5.1.0, Motion 15.0.2, and Tailwind CSS 4.3.5.
- Created all nine Phase 00 planning documents in `docs/`:
  - `PROJECT_BRIEF.md`
  - `TECH_STACK.md`
  - `ARCHITECTURE.md`
  - `ASSET_REGISTER.md`
  - `CONTENT_INVENTORY.md`
  - `PERFORMANCE_PLAN.md`
  - `TEST_PLAN.md`
  - `DEVELOPMENT_ROADMAP.md`
  - `CHANGELOG.md`
