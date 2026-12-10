# PROJECT ODYSSEY — PERFORMANCE, ACCESSIBILITY & SEO PLAN

**Target Frame Rate:** 60 FPS on modern desktop GPUs; 30+ FPS stable on mid-range mobile GPUs.  
**Initial Load Budget:** Core shell + World 01 ≤ 5 MB compressed; total session transfer ≤ 16 MB across all 4 worlds.

---

## 1. Progressive & Lazy Loading Strategy

- **Route-Level Split:** Next.js App Router loads the lightweight HTML/CSS shell and Recruiter Mode first; `<ExperienceCanvas />` is dynamically imported (`ssr: false`).
- **World-Level Streaming:** Only World 01 assets are fetched on initial 3D boot. World 02, 03, and 04 `.glb` bundles are prefetched in the background when the user approaches 70% progress of the current world, or on demand via portal/navigation click.
- **Asset Disposal:** On world exit, invoke `dispose()` on unmounted geometries, materials, and textures, and call `useGLTF.clear(url)` for distant worlds to prevent VRAM leaks on mobile Safari/Chrome.

---

## 2. Geometry & Texture Compression

- **Draco / Meshopt:** Static architectural/environment `.glb` files compressed with `meshopt` (fast WASM/JS decode, smaller than Draco for many low-poly meshes) or `DRACOLoader` (self-hosted decoder in `public/draco/` to avoid external CDN latency).
- **KTX2 / Basis Universal:** Textures transcoded to GPU-native formats (BC7/ASTC/ETC2) via `KTX2Loader` (self-hosted transcoder in `public/basis/`), reducing VRAM usage by ~75% compared to raw PNG/JPEG.
- **Texture Caps:** Max `1024x1024` for hero props/terrain; `512x512` for secondary props; `1024x512` for HDRI environment maps.

---

## 3. Rendering Optimization (LOD, Instancing & Adaptive Quality)

- **Instancing (`InstancedMesh`):** All repeated props (trees, rocks, streetlights, orbital asteroids, stars) rendered in single draw calls. Target **≤ 60 draw calls** per active world.
- **Level of Detail (LOD):** Distance-based `THREE.LOD` or visibility culling on detailed landmarks and distant world props.
- **Adaptive Rendering:**
  - Use Drei's `<PerformanceMonitor>` to dynamically step down DPR (`[1, 2]` → `[1, 1.25]` → `[0.75, 1]`), disable post-processing bloom, and reduce shadow map resolution (`2048` → `1024` → `off`) if rolling FPS drops below 45 FPS.
- **Mobile GPU Limitations:**
  - Detect coarse pointer / mobile GPU tier on boot; default to `medium` or `low` quality tier (no heavy bloom, baked/simple shadows, capped `dpr={1.5}`).

---

## 4. WebGL Fallback, Accessibility & SEO

- **WebGL Fallback:** Pre-flight `canvas.getContext('webgl2')` check + React Error Boundary. If WebGL2 is unavailable or crashes, render `<FallbackPortfolio />` with full content parity.
- **Accessibility (WCAG 2.1 AA):**
  - Full keyboard navigation for HUD, Landmark cards, and Recruiter Mode (`Tab`, `Enter`, `Esc`).
  - `prefers-reduced-motion`: Disables camera shake, warp flashes, and auto-rotating backgrounds; defaults to calm direct transitions or Recruiter Mode.
  - Screen-reader landmarks (`<main>`, `<nav>`, `aria-live="polite"` for milestone announcements).
- **SEO:** Semantic HTML content and JSON-LD `Person` schema rendered in SSR DOM (visually integrated or accessible via Recruiter/2D mode) so crawlers index Sarthak's full profile, projects, and experience.
