# PROJECT ODYSSEY — SYSTEM ARCHITECTURE

**Phase:** Phase 00 — Architecture Blueprint  
**Target Stack:** Next.js 16 App Router + React 19 + R3F v9 + Rapier v2 + Zustand v5 + Tailwind v4

---

## 1. High-Level Architectural Principles

1. **Zero-Allocation Render Loop:** `useFrame` callbacks read transient state via `useOdysseyStore.getState()` and mutate reusable `THREE.Vector3` / `THREE.Quaternion` scratch objects. React state updates are reserved for discrete UI events (world transitions, milestone unlocks, HUD modals, Recruiter Mode).
2. **Strict Client/Server Boundary:** Next.js App Router renders semantic SEO metadata, structured JSON-LD, and an accessible fallback shell on the server. The WebGL `<Canvas>` and Rapier WASM physics load strictly on the client via `next/dynamic(..., { ssr: false })` inside a WebGL-capability guard + Error Boundary.
3. **Single Active World + Adjacent Preload:** Only the active world's physics colliders and heavy meshes are mounted; transitions use a smooth fade/warp portal while disposing the previous world's GPU buffers.
4. **Unified Control Contract:** Character, Vehicle, and Spaceship controllers implement a common input interface (`InputState`) fed by Keyboard/Mouse, Scroll Autopilot, or Mobile Virtual Joystick.

---

## 2. Core Subsystems

### 2.1 Scene & World Management
- `WorldId`: `'arrival' | 'production' | 'beyond' | 'connect'`
- `WorldDirector` mounts the active world component (`<ArrivalWorld />`, `<ProductionDistrict />`, `<BeyondOrbital />`, `<ConnectStation />`) inside `<Physics>`, manages ambient lighting/HDRI environment swaps, and orchestrates transition portals.

### 2.2 Controllers (Character, Vehicle, Spaceship)
- **Character Controller (World 01 & 02 on-foot, World 04):** Kinematic/dynamic `RigidBody` capsule with ground-raycast detection, walk/run/jump states, smooth yaw alignment to movement vector, and animation state machine (`idle`, `walk`, `run`, `jump`).
- **Vehicle Controller (World 02 — Production District):** Dynamic `RigidBody` chassis with arcade-tuned suspension/raycast wheels, steering/throttle/brake damping, enter/exit proximity trigger near the garage.
- **Spaceship Controller (World 03 — Beyond):** 6-DOF/arcade flight `RigidBody` (zero-gravity damping, pitch/yaw/roll banking, boost thruster) navigating orbital experience/education/certification beacons.

### 2.3 Third-Person Camera Rig
- Spring-damped follow camera (`CameraRig`) with mode-specific offsets (`foot`, `vehicle`, `spaceship`, `autopilot`, `landmark-focus`).
- Raycast terrain/wall occlusion check to prevent clipping through geometry.
- Supports smooth `lerp`/`damp` transitions when locking onto a project landmark card.

### 2.4 Physics & Collision (`@react-three/rapier`)
- Fixed-timestep simulation (`timeStep="vary"` or `1/60` clamped).
- Static `Trimesh` or simplified `Cuboid`/`Hull` colliders for world terrain and buildings (never high-poly visual meshes as physics colliders).
- Sensor colliders (`sensor={true}`) for milestone trigger zones and portal transitions.

### 2.5 Input Management & Scroll Autopilot
- `InputManager` normalizes WASD/Arrows, `Shift` (sprint/boost), `Space` (jump/brake), `E` (interact/enter vehicle), `R` (Recruiter Mode), and touch joystick vectors into a single Zustand/ref snapshot.
- **Scroll Autopilot:** Each world defines a `THREE.CatmullRomCurve3` spline path. Scrolling increments/decrements normalized progress `t ∈ [0, 1]`, smoothly driving the avatar/vehicle/ship and camera along the path through every landmark. Any WASD input seamlessly hands control back to free-roam.

### 2.6 Trigger Zones, Milestones & State Management (Zustand)
- `useOdysseyStore` holds:
  - `activeWorld`, `controlMode` (`'autopilot' | 'freeroam' | 'recruiter'`)
  - `activeVehicle` (`'foot' | 'car' | 'ship'`)
  - `activeLandmarkId`, `visitedMilestones[]`
  - `qualityTier` (`'high' | 'medium' | 'low'`)
  - `isRecruiterModeOpen`, `isMuted`, `webglSupported`

### 2.7 HUD, Recruiter Mode & WebGL Fallback
- **Non-blocking HUD:** World progress bar, subtle control hints, audio toggle, quality/FPS selector, and Recruiter Mode CTA.
- **Landmark Drawer/Card:** Opens when entering a trigger zone or clicking a landmark; shows summary, stack, live/GitHub links, and optional deep case study modal.
- **Recruiter Mode:** 60–90 second structured overlay (or guided quick-jump chapters) presenting Sarthak's bio, 3 internships, 3 flagship projects, skills, and Connect links with zero 3D friction.
- **Error Boundary & WebGL Fallback:** Detects missing WebGL2 context or runtime GPU crash and renders a clean, styled 2D interactive portfolio view using the exact same `src/data/` content.

### 2.8 SEO & Mobile Architecture
- **SEO:** Server-rendered `<main>` / `<noscript>` semantic sections or dedicated `/recruiter` (or `/overview`) route + `metadata` & JSON-LD `Person` schema so search engines index all portfolio content.
- **Mobile:** Responsive virtual thumbstick + action buttons (`Boost`, `Interact`), automatic `medium`/`low` quality tier, and prominent "Switch to Recruiter Overview" pill.

---

## 3. Proposed Folder Structure

```text
project-odyssey/
├── docs/                          # Phase 00+ engineering & planning docs
├── public/
│   ├── models/                    # Compressed .glb (Draco/Meshopt)
│   ├── textures/                  # KTX2 textures & HDRIs
│   └── audio/                     # Compressed .ogg/.mp3 SFX & ambient loops
├── src/
│   ├── app/
│   │   ├── layout.tsx             # Fonts, metadata, JSON-LD, theme
│   │   ├── page.tsx               # Entry: mounts ExperienceShell + semantic fallback
│   │   └── globals.css            # Tailwind v4 @theme tokens
│   ├── data/
│   │   ├── profile.ts             # Identity, bio, journey, perspectives
│   │   ├── projects.ts            # Shineora, Elize AI, Morphed Studios
│   │   ├── experience.ts          # ITC, BeeSkilled, Shineora, Education, Certs
│   │   └── worlds.ts              # Spline waypoints, landmark coords, triggers
│   ├── store/
│   │   └── useOdysseyStore.ts     # Zustand store (world, mode, milestones, quality)
│   ├── experience/                # Client-only 3D subsystem ('use client')
│   │   ├── ExperienceCanvas.tsx   # Dynamic Canvas + ErrorBoundary + Fallback
│   │   ├── WorldDirector.tsx      # World switching, lighting, disposal
│   │   ├── CameraRig.tsx          # Third-person & spline autopilot camera
│   │   ├── controllers/
│   │   │   ├── CharacterController.tsx
│   │   │   ├── VehicleController.tsx
│   │   │   └── SpaceshipController.tsx
│   │   ├── systems/
│   │   │   ├── InputManager.ts
│   │   │   ├── SplineAutopilot.ts
│   │   │   └── AssetLoader.ts     # DRACO/KTX2 config & disposal helpers
│   │   ├── components/
│   │   │   ├── TriggerZone.tsx
│   │   │   └── PortalGate.tsx
│   │   └── worlds/
│   │       ├── ArrivalWorld.tsx
│   │       ├── ProductionDistrict.tsx
│   │       ├── BeyondOrbital.tsx
│   │       └── ConnectStation.tsx
│   └── ui/
│       ├── HudOverlay.tsx
│       ├── LandmarkCard.tsx
│       ├── RecruiterMode.tsx
│       ├── MobileControls.tsx
│       └── FallbackPortfolio.tsx
├── next.config.ts
├── tsconfig.json
└── package.json
```
