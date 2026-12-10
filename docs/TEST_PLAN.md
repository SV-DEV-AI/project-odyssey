# PROJECT ODYSSEY — TEST & VERIFICATION PLAN

**Principle:** Every approved development phase must pass all applicable gates before completion is declared.

---

## 1. Automated Static & Build Checks (Every Phase)

| Check | Command / Tool | Pass Criteria |
| :--- | :--- | :--- |
| **TypeScript** | `npx tsc --noEmit` | Zero type errors under strict mode |
| **Linting** | `npm run lint` (ESLint) | Zero errors; zero unaddressed React hooks/R3F rule violations |
| **Production Build** | `npm run build` | Clean Next.js App Router build; zero SSR `window`/WebGL crashes |

---

## 2. Runtime & Functional Verification

1. **Console & Network Cleanliness:**
   - Zero uncaught exceptions, zero React hydration mismatches, zero 404s on `.glb`/`.ktx2`/WASM decoders.
   - Zero React Strict Mode double-init crashes in Rapier physics.
2. **Controller & Camera Tests:**
   - World 01: Walk, run, jump, camera collision, spline scroll autopilot, and seamless handoff to WASD.
   - World 02: Enter/exit vehicle, driving physics, landmark trigger zones for Shineora, Elize AI, Morphed Studios.
   - World 03: Spaceship flight, orbital trigger beacons, smooth transition to Connect Station.
3. **UI, Recruiter Mode & Fallback Tests:**
   - Recruiter Mode opens from any world, completes 60–90s overview flow, and links open in new tabs (`rel="noopener noreferrer"`).
   - WebGL disabled / Error Boundary simulation cleanly renders `<FallbackPortfolio />` with all content intact.
   - Mobile viewport (`390x844`) touch joystick and responsive HUD do not overlap or clip.

---

## 3. Performance & Memory Gates

- **FPS Target:** ≥ 55 FPS on desktop (1440x900) under `high` tier; ≥ 30 FPS on throttled mobile emulation.
- **Draw Calls:** ≤ 60 per active world (verified via `renderer.info.render.calls`).
- **Memory Leak Check:** Transition `Arrival → Production → Beyond → Connect → Arrival` 3 times; confirm `renderer.info.memory.geometries` and `textures` return to baseline without unbounded growth.
- **Lighthouse (Production Build):** Accessibility ≥ 95, SEO ≥ 95, Best Practices ≥ 95.
