# PROJECT ODYSSEY — DEVELOPMENT ROADMAP

**Workflow Rule:** Each phase requires explicit user approval before starting and concludes with full verification + documentation updates.

---

## Phase 00 — Master Technical Audit *(Current — Complete)*
- Environment & disk space verification.
- Read-only audit of existing portfolio (`CONTENT_INVENTORY.md`).
- Tech stack & peer dependency audit (`TECH_STACK.md`).
- Architecture, asset register, performance, and test planning (`docs/*`).

## Phase 01 — Foundation, Scaffold & Semantic Shell
- Configure `B:` drive npm cache (`B:\npm-cache`) and `TEMP`/`TMP` (`B:\tmp`) to avoid `C:` drive `ENOSPC`.
- Initialize Next.js 16 + React `~19.3.1` + TypeScript + Tailwind v4 + R3F v9 + Rapier v2 + Zustand v5 + Motion v15.
- Configure `next.config.ts` (`transpilePackages`), ESLint, and folder structure.
- Populate `src/data/` from verified `CONTENT_INVENTORY.md`.
- Build WebGL2 capability guard, Error Boundary, `<FallbackPortfolio />`, SEO metadata, and initial `<ExperienceCanvas />` smoke scene.

## Phase 02 — Core Engine: Camera, Input, Autopilot & Physics
- Implement `InputManager` (WASD, Shift, Space, E, touch joystick) and `useOdysseyStore`.
- Implement `CharacterController` with Rapier capsule physics & ground raycast.
- Implement `CameraRig` (spring-damped third-person follow + occlusion).
- Implement `SplineAutopilot` (`CatmullRomCurve3` scroll-driven travel + instant WASD override).
- Implement `TriggerZone` and `PortalGate` primitives.

## Phase 03 — World 01: Arrival & Non-Blocking HUD
- Build World 01 terrain, monoliths, instanced foliage, and lighting/HDRI.
- Integrate Identity, 4-Phase Journey, Technical Arsenal, and Perspectives landmarks.
- Build `HudOverlay`, `LandmarkCard`, and `RecruiterMode` (60–90s executive overview).

## Phase 04 — World 02: Production District & Vehicle Controller
- Build garage & cinematic production environment.
- Implement `VehicleController` (drivable car + enter/exit interaction).
- Build interactive landmarks, cards, and case study modals for **Shineora**, **Elize AI**, and **Morphed Studios**.

## Phase 05 — World 03: Beyond & Connect Station
- Build orbital environment and `SpaceshipController` (6-DOF/arcade flight).
- Integrate Experience (ITC, BeeSkilled, Shineora), Education (SRMIST, CMS), 7 Certifications, and LeetCode beacons.
- Build **Connect Station** with verified links, resume download, and contact actions.

## Phase 06 — Polish, Asset Optimization, Mobile & Release Readiness
- Compress all `.glb` (Meshopt/Draco) and `.ktx2` textures; verify disposal across world transitions.
- Tune `PerformanceMonitor` adaptive quality, mobile controls, and `prefers-reduced-motion`.
- Run full Lighthouse, memory leak, cross-browser, and regression suite before deployment approval.
