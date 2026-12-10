# PROJECT ODYSSEY — ASSET REGISTER & ACQUISITION PLAN

**Phase:** Phase 00 — Asset Research (No Downloads Performed)  
**Target Formats:** `.glb` (Meshopt/Draco compressed), `.ktx2` (Basis Universal textures), `.hdr`/`.exr` (low-res 1K–2K IBL), `.ogg`/`.mp3` (audio)

---

## 1. Evaluated Asset Sources & Licensing

| Source | Asset Categories | License | Attribution Required? | Native Format & Pipeline |
| :--- | :--- | :--- | :--- | :--- |
| **Poly Haven** | PBR textures, HDRI skies/studio lighting, photoreal props | **CC0 1.0** (Public Domain) | **No** (optional credit) | `.gltf`/`.glb`, `.exr`/`.hdr`, `.png` → optimize to 1K KTX2 / 1K HDR |
| **Quaternius** | Stylized characters, vehicles, spaceships, sci-fi & nature packs | **CC0 1.0** / Permissive QAL | **No** (optional credit) | `.glb` / `.fbx` → ready for glTF-Transform compression |
| **Kenney** | Modular sci-fi kits, garage/city props, UI & game SFX audio | **CC0 1.0** (Public Domain) | **No** (optional credit) | `.glb` & `.ogg` → ultra-lightweight, consistent stylized geometry |
| **Mixamo (Adobe)** | Humanoid character rig & locomotion animations (idle, walk, run, jump) | **Royalty-Free** (Commercial & personal use in final product) | **No** | `.fbx` → import into Blender, merge NLA animation tracks, export single `.glb` |
| **AmbientCG** | PBR surface materials (asphalt, brushed metal, concrete, carbon) | **CC0 1.0** (Public Domain) | **No** | `.png`/`.jpg` → pack into `.glb` or convert to `.ktx2` |
| **Freesound** | Ambient space/wind/garage loops & UI/engine SFX | **Mixed (Per-file)** | **Yes if CC-BY; No if CC0** | Filter strictly for **CC0** (or log CC-BY credits in `/credits`) |

---

## 2. World-by-World Asset Plan

| World | Required Assets | Recommended Source | Target Budget (Compressed) |
| :--- | :--- | :--- | :--- |
| **Shared / Avatar** | Stylized developer avatar + Idle/Walk/Run/Jump animations | Quaternius / Mixamo | ≤ 1.5 MB `.glb` |
| **World 01 — Arrival** | Stylized terrain/monolith, rocks/trees (instanced), dawn/night HDRI | Quaternius + Poly Haven (1K HDRI) | ≤ 3.0 MB total |
| **World 02 — Production District** | Garage bay, drivable sports/concept car, 3 project holo-stands, asphalt PBR | Quaternius / Kenney + AmbientCG | ≤ 4.5 MB total |
| **World 03 — Beyond** | Piloted spaceship, orbital ring/stations, asteroid field (instanced), starfield shader | Quaternius / Kenney | ≤ 4.0 MB total |
| **Final — Connect Station** | Docking platform, holographic terminal props, ambient beacon | Kenney Sci-Fi Space Kit | ≤ 2.0 MB total |
| **Audio (Optional/Muted by default)** | Subtle UI hover/click, portal whoosh, engine hum, orbital ambient | Kenney Audio + Freesound (CC0) | ≤ 1.5 MB total |

---

## 3. Optimization Pipeline (To Be Executed in Phase 02+)

1. **Blender Cleanup:** Apply transforms, merge duplicate materials, bake Mixamo NLA clips into one `.glb`, and create simplified collision meshes.
2. **`gltf-transform` CLI:**
   - `--compress meshopt` (or `--draco` for static meshes)
   - `--texture-compress ktx2` (UASTC for normal maps, ETC1S for albedo/roughness)
   - `--prune` & `--dedup` to strip unused nodes and textures.
3. **Attribution Log:** Even for CC0 assets, maintain a voluntary `Credits` section in the HUD/footer acknowledging Poly Haven, Quaternius, Kenney, AmbientCG, and Mixamo.
