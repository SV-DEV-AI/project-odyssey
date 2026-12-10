# PROJECT ODYSSEY — PROJECT BRIEF

**Project Name:** Project Odyssey — The Interactive Developer Universe  
**Owner:** Sarthak Verma  
**Phase:** Phase 00 — Master Technical Audit & Planning  
**Date:** 2026-12-10  
**Workspace Root:** `B:\projects\project Odyssey`  
**Reference Portfolio (Read-Only):** `https://portfolio-neon-nu-yqe0jgek8d.vercel.app/`

---

## 1. Executive Summary

Project Odyssey is a greenfield, cinematic, open-world interactive 3D web portfolio designed to showcase Sarthak Verma's engineering work, AI/ML & data automation experience, academic background, and product mindset. Rather than replacing clarity with novelty, Odyssey pairs an explorable 3D universe with a non-blocking interactive HUD, a dedicated **Recruiter Mode** (60–90 second guided executive overview), and an accessible, SEO-friendly 2D fallback/semantic layer.

---

## 2. Core Objectives

1. **Cinematic Open-World Portfolio:** Seamless progression across four themed environments (Arrival, Production District, Beyond, Connect Station).
2. **Multi-Modal Exploration:**
   - Third-person camera with WASD free-roam movement (walk, run, jump).
   - Scroll-based autopilot along curated spline paths (for zero-friction browsing).
   - Vehicle driving in World 02 (Production District) and spaceship flight in World 03 (Beyond).
   - Trigger-based milestones that surface non-blocking HUD cards and project case studies.
3. **Recruiter-First Usability:**
   - Dedicated **Recruiter Mode** delivering a structured 60–90 second overview of identity, 3 internships, 3 flagship projects, skills, and contact links without requiring 3D navigation skill.
4. **Performance & Accessibility:**
   - Progressive world loading, compressed assets (Draco/Meshopt + KTX2), adaptive DPR, mobile touch controls, keyboard/screen-reader alternatives, and a full WebGL fallback.

---

## 3. World & Narrative Structure

| World | Environment | Theme & Purpose | Core Content |
| :--- | :--- | :--- | :--- |
| **World 01 — Arrival** | Cinematic landscape & monolith plaza | Identity, origin story, core skills, and technical interests | Sarthak Verma bio, 4-phase Journey, Technical Arsenal, Perspectives (Developer / AI Builder / Entrepreneur) |
| **World 02 — Production District** | Garage & cinematic production bay + drivable vehicle | Flagship projects & interactive landmarks | **Shineora**, **Elize AI**, **Morphed Studios** (cards, live/repo links, optional deep case studies) |
| **World 03 — Beyond** | Spaceship & orbital environment | Career trajectory, credentials, & future ambitions | **ITC Limited**, **BeeSkilled**, **Shineora Arts & Jewels** internships; **SRMIST** & **CMS** education; 7 certifications; **LeetCode (132+)**; Summer 2027 goals |
| **Final Destination — Connect Station** | Futuristic orbital/docking contact station | Direct outreach & recruiter conversion | Email (pending verification), LinkedIn, GitHub, LeetCode, downloadable Resume (pending verification), Live Status |

---

## 4. Visual Identity Alignment

Derived from the existing portfolio (without copying its implementation):
- **Palette:** Midnight navy/obsidian base (`#060913` / `#0B1120`), elevated slate-navy surfaces, crisp off-white primary text, cool slate secondary text, warm gold/amber accents (`#F59E0B` / `#D4AF37` family) for milestones and CTAs, emerald green for live availability indicators.
- **Typography:** Editorial serif display headings paired with a clean geometric sans-serif UI/body font and tracked uppercase metadata labels.

---

## 5. Non-Negotiable Engineering Constraints

- **Phased Execution:** One approved phase at a time; never auto-advance.
- **No Unverified Claims:** Never invent dates, metrics, credentials, or contact details. All gaps in the existing portfolio are flagged in `CONTENT_INVENTORY.md`.
- **Clean Separation:** 3D `<Canvas>` isolated in client-only boundaries; semantic HTML/SEO content rendered cleanly for crawlers and WebGL-disabled environments.
