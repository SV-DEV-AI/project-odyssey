# PROJECT ODYSSEY — TECHNICAL STACK EVALUATION

**Audit Date:** 2026-12-10 *(Corrected & Re-verified)*  
**Environment Verified:** Node.js `v22.18.0`, Local `npm` `11.18.0` (`C:\Program Files\nodejs\npm.ps1`; registry latest `12.2.3`), Git `2.53.0.windows.3`

---

## 1. Verified Registry Versions & Peer Dependencies

All versions below were re-verified directly against `https://registry.npmjs.org/<package>/latest` via read-only HTTPS GET (no disk writes):

| Package | Latest Stable | Verified Peer Dependencies / Notes |
| :--- | :--- | :--- |
| `npm` | `12.2.3` *(Local CLI: `11.18.0`)* | Local `npm -v` is `11.18.0` (earlier external reference to `11.8.0` is not present on this machine) |
| `next` | `16.5.1` | `react`: `^18.2.0 \|\| 19.0.0-rc-... \|\| ^19.0.0`, `react-dom`: `^18.2.0 \|\| ^19.0.0` |
| `react` | `19.3.1` | — |
| `react-dom` | `19.3.1` | `react`: `^19.3.1` |
| `typescript` | `7.0.2` | *(Note: TS 5.8.x LTS fallback if any R3F/Next plugin `.d.ts` has issues under TS 7)* |
| `three` | `0.187.0` | Core WebGL/WebGPU 3D engine (ships built-in types) |
| `@types/three` | `0.187.0` | `{}` (DefinitelyTyped companion types for `three`) |
| `@react-three/fiber` | `9.8.2` | `react`: `>=19 <19.4`, `react-dom`: `>=19 <19.4`, `three`: `>=0.156` |
| `@react-three/drei` | `10.7.9` | `react`: `^19`, `react-dom`: `^19`, `three`: `>=0.159`, `@react-three/fiber`: `^9.0.0` |
| `@react-three/rapier` | `2.2.0` | `react`: `^19`, `three`: `>=0.159.0`, `@react-three/fiber`: `^9.0.4` |
| `@react-three/postprocessing` | `3.2.2` | `react`: `^19.0.0`, `three`: `>=0.156.0`, `postprocessing`: `^6.36.0`, `@react-three/fiber`: `>=9.7.0` |
| `zustand` | `5.1.0` | `react`: `>=18.0.0`, `use-sync-external-store`: `>=1.2.0` |
| `gsap` | `3.15.1` | Framework-agnostic animation |
| `motion` | `15.0.2` | `react`: `^18.0.0 \|\| ^19.0.0`, `react-dom`: `^18.0.0 \|\| ^19.0.0` |
| `tailwindcss` | `4.3.5` | CSS-first `@theme` config |
| `@tailwindcss/postcss` | `4.3.5` | PostCSS plugin for Tailwind v4 |

---

## 1A. Audit Investigation Notes (npm CLI, Registry Failures & `C:` Storage)

1. **`npm` Version Discrepancy (`11.8.0` vs `11.18.0`):**
   - `npm -v` executed at `B:\projects\project Odyssey` resolves to `C:\Program Files\nodejs\npm.ps1` and outputs **`11.18.0`**. No `11.8.0` binary exists in this environment; `11.8.0` was an unverified/misread figure. The latest `npm` release on the registry is `12.2.3`.
2. **Failed `npm view` Commands During Initial Audit:**
   - **Cause 1 (PowerShell JSON parsing):** `npm view <pkg> version peerDependencies --json` returns a plain string (not an object) when `peerDependencies` is absent, causing `$info.version` to evaluate blank for `react`, `typescript`, `three`, `gsap`, `tailwindcss`, and `@tailwindcss/postcss`.
   - **Cause 2 (`ENOSPC` on `C:`):** Subsequent `npm view` calls attempted to write cache/debug logs to `C:\Users\Sarthak\AppData\Local\npm-cache` and failed with `ENOSPC: no space left on device, write` because `C:` has only `0.07 GB` free.
   - **Resolution:** All 16 packages were re-queried directly from `https://registry.npmjs.org/<pkg>/latest` with zero disk writes.
3. **`C:` Drive Storage Issue & Safe `B:` Drive Configuration:**
   - `C:` has `0.07 GB` free (`157.41 GB` used), while `B:` has `314.92 GB` free.
   - **Recommended Pre-Phase-01 Configuration (do not run until Phase 01 is approved):**
     - Redirect npm cache to `B:\`: `npm config set cache "B:\npm-cache" --global` (or set `$env:npm_config_cache = "B:\npm-cache"`).
     - Redirect temp directories in the build/install shell: `$env:TEMP = "B:\tmp"; $env:TMP = "B:\tmp"`.

---

## 2. Compatibility Findings & Known Issues

1. **React 19 + R3F v9 Alignment (CRITICAL):**
   - `@react-three/fiber` `9.8.2` strictly requires `react >=19 <19.4`. Current `react@19.3.1` satisfies this, **but** we must pin `react` and `react-dom` to `~19.3.1` (or `19.2.x` if any 19.3 reconciler edge-case arises) so an automatic minor bump to `19.4.x` does not break peer dependencies.
   - R3F v8 is incompatible with React 19; Rapier v1 is incompatible with R3F v9. Using R3F `9.x`, Drei `10.x`, and Rapier `2.x` eliminates legacy `forwardRef` workarounds and `Vector3Array` deprecations (`Vector3Tuple` is used in v2).
2. **Next.js 16 App Router + Client-Only 3D Boundary:**
   - Next.js App Router defaults to React Server Components (RSC). `<Canvas>`, `three`, and `@react-three/rapier` (WASM) require browser APIs (`window`, `WebGLRenderingContext`, `WebAssembly`).
   - **Mitigation:** Isolate the 3D scene behind `'use client'` and `next/dynamic(..., { ssr: false })`, and configure `transpilePackages: ['three', '@react-three/drei', '@react-three/rapier']` in `next.config.ts` if ESM resolution requires it.
3. **React Strict Mode in Development:**
   - R3F v9 + Rapier WASM can log double-mount warnings or trigger physics world re-initialization in React Strict Mode dev builds. We will ensure clean `useEffect` disposal and test both Strict Mode dev and production builds.
4. **TypeScript `7.0.2` vs `5.x`:**
   - `npm view typescript version` returned `7.0.2` (native/next-gen TypeScript release). While exciting, Next.js `16.5.1` and `@types/three` ecosystem tooling should be verified with `tsc --noEmit` in Phase 01; if any third-party `.d.ts` plugin breaks under TS 7, pinning `typescript@^5.8.x` is a zero-risk fallback.
5. **Tailwind CSS v4 (`4.3.5`):**
   - Uses `@import "tailwindcss";` and `@theme` in CSS instead of `tailwind.config.js`. Clean and fast, but requires `@tailwindcss/postcss`.
6. **GSAP vs. Motion (Framer Motion):**
   - Using both `gsap` and `motion` adds bundle weight if overlapped. **Recommendation:** Use `gsap` strictly for deterministic 3D camera/spline/timeline choreography if needed (or R3F `useFrame` + `THREE.CatmullRomCurve3` for zero extra weight), and `motion` (`motion/react`) for declarative HUD/Recruiter Mode UI transitions. Better yet: evaluate whether `THREE.CatmullRomCurve3` + `maath` damping in `useFrame` removes the need for `gsap` entirely, keeping the bundle lean.

---

## 3. Recommended Stack

- **Framework:** Next.js `16.5.x` (App Router, `next/dynamic` for 3D)
- **UI & Language:** React `19.3.x` (pinned `<19.4`), TypeScript (`5.8.x` or `7.0.x` verified in Phase 01)
- **3D Engine:** Three.js `0.187.x` + `@react-three/fiber` `9.8.x` + `@react-three/drei` `10.7.x`
- **Physics:** `@react-three/rapier` `2.2.x` (for character/vehicle/trigger colliders)
- **Post-Processing:** `@react-three/postprocessing` `3.2.x` (optional, gated by adaptive quality tier)
- **State Management:** Zustand `5.1.x` (transient `getState()` reads inside `useFrame` to avoid React re-renders)
- **UI Animation & Styling:** `motion` `15.0.x` + Tailwind CSS `4.3.x`

---

## 4. Alternatives & Trade-Offs

| Decision | Chosen | Alternative | Trade-Off |
| :--- | :--- | :--- | :--- |
| **3D Layer** | React Three Fiber + Drei | Vanilla Three.js | R3F integrates cleanly with React state/HUD and Next.js; slight reconciler overhead, mitigated by transient Zustand reads in `useFrame`. |
| **Physics** | `@react-three/rapier` (WASM) | Custom AABB / Three.js Raycaster | Rapier gives accurate rigid-body vehicle & character collision; adds ~1–2 MB WASM download, mitigated by lazy-loading physics with the 3D canvas. |
| **UI Motion** | `motion` | CSS transitions / GSAP | `motion` is declarative for React HUD & Recruiter drawer; GSAP is heavier if only used for DOM. |
| **Autopilot** | `THREE.CatmullRomCurve3` + `useFrame` damping | GSAP ScrollTrigger | Native Three.js spline math runs inside the R3F render loop with zero DOM scroll-jacking conflicts. |
