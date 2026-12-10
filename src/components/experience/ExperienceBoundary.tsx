"use client";

import { useEffect, useSyncExternalStore } from "react";
import { motion } from "motion/react";
import { ErrorBoundary } from "@/components/common/ErrorBoundary";
import { ActionButton, ActionLink } from "@/components/common/ActionButton";
import { FallbackOverview } from "@/components/interface/FallbackOverview";
import { PROFILE_DATA, CONTACT_DATA } from "@/data/profile";
import { WORLDS_BLUEPRINT } from "@/data/worlds";
import { detectWebGL2, type WebGLCapabilities } from "@/lib/webgl";
import { useOdysseyStore } from "@/store/useOdysseyStore";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

let cachedWebGL: WebGLCapabilities | null = null;
const SERVER_WEBGL: { supported: boolean | null; renderer: string | null; reason?: string } = {
  supported: null,
  renderer: null,
};

function subscribeNoop(): () => void {
  return () => {};
}

function getWebGLSnapshot() {
  if (!cachedWebGL) {
    cachedWebGL = detectWebGL2();
  }
  return cachedWebGL;
}

function getServerWebGLSnapshot() {
  return SERVER_WEBGL;
}

function InteractiveUniverseShell({ rendererLabel }: { rendererLabel: string | null }) {
  const activeWorld = useOdysseyStore((s) => s.activeWorld);
  const setActiveWorld = useOdysseyStore((s) => s.setActiveWorld);
  const setExperienceMode = useOdysseyStore((s) => s.setExperienceMode);
  const prefersReduced = usePrefersReducedMotion();

  const currentBlueprint =
    WORLDS_BLUEPRINT.find((w) => w.id === activeWorld) ?? WORLDS_BLUEPRINT[0]!;

  return (
    <div className="mx-auto max-w-[var(--spacing-container)] px-4 py-10 sm:px-6 sm:py-14">
      {/* Phase 01 Staging Hero */}
      <motion.section
        aria-labelledby="odyssey-hero-title"
        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReduced ? 0.01 : 0.45 }}
        className="relative overflow-hidden rounded-3xl border border-border-subtle bg-obsidian/90 p-6 shadow-[var(--shadow-card)] sm:p-10"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-border-gold bg-surface px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-gold-400">
            Phase 01 • Application Foundation
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface/80 px-3 py-1 font-mono text-[11px] text-emerald-400">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            WebGL2 Ready{rendererLabel ? ` (${rendererLabel.slice(0, 34)})` : ""}
          </span>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div className="space-y-4">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-ink-secondary">
              {PROFILE_DATA.roleHeadline}
            </p>
            <h1
              id="odyssey-hero-title"
              className="font-display text-4xl font-semibold tracking-tight text-ink-primary sm:text-6xl"
            >
              {PROFILE_DATA.name}
            </h1>
            <p className="text-lg font-medium text-gold-400">{PROFILE_DATA.tagline}</p>
            <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
              {PROFILE_DATA.bio}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <ActionButton
                variant="primary"
                size="lg"
                onClick={() => setExperienceMode("overview")}
              >
                Open Recruiter Overview
              </ActionButton>
              {CONTACT_DATA.socialLinks.slice(0, 2).map((link) => (
                <ActionLink key={link.id} href={link.url} external variant="secondary" size="lg">
                  {link.label}
                </ActionLink>
              ))}
            </div>
          </div>

          {/* 3D Canvas Boundary Staging Card */}
          <div className="rounded-2xl border border-border-gold bg-surface/85 p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-400">
              {currentBlueprint.indexLabel} • Planned Sector
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink-primary">
              {currentBlueprint.title}
            </h2>
            <p className="mt-1 text-xs font-medium text-ink-secondary">
              {currentBlueprint.subtitle}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              {currentBlueprint.summary}
            </p>
            <div className="mt-4 rounded-xl border border-border-subtle bg-void/70 p-3 text-xs text-ink-muted">
              <span className="font-semibold text-ink-secondary">3D Canvas Boundary:</span>{" "}
              WebGL2 capability verified. Interactive 3D worlds, physics, and controllers are
              scheduled for Phases 02–05.
            </div>
          </div>
        </div>
      </motion.section>

      {/* World Blueprint Selector */}
      <section aria-labelledby="world-roadmap-heading" className="mt-10 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold-400">
              Universe Architecture
            </p>
            <h2
              id="world-roadmap-heading"
              className="mt-1 font-display text-3xl font-semibold text-ink-primary"
            >
              Four-World Progression Blueprint
            </h2>
          </div>
          <p className="text-xs text-ink-muted">
            Select a sector to preview its planned architecture and content scope.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WORLDS_BLUEPRINT.map((world) => {
            const isSelected = world.id === activeWorld;
            return (
              <button
                key={world.id}
                type="button"
                onClick={() => setActiveWorld(world.id)}
                className={`rounded-2xl border p-5 text-left transition-all cursor-pointer ${
                  isSelected
                    ? "border-gold-400 bg-surface-elevated shadow-[var(--shadow-gold-glow)]"
                    : "border-border-subtle bg-surface/70 hover:border-border-gold"
                }`}
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold-400">
                  {world.indexLabel}
                </span>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-ink-primary">
                  {world.title}
                </h3>
                <p className="mt-1 text-xs text-ink-secondary">{world.environment}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {world.highlights.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-border-subtle bg-obsidian px-2.5 py-0.5 text-[11px] text-ink-secondary"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function ExperienceBoundary() {
  const experienceMode = useOdysseyStore((s) => s.experienceMode);
  const setWebglSupported = useOdysseyStore((s) => s.setWebglSupported);
  const capabilities = useSyncExternalStore(
    subscribeNoop,
    getWebGLSnapshot,
    getServerWebGLSnapshot
  );

  useEffect(() => {
    if (capabilities.supported !== null) {
      setWebglSupported(capabilities.supported);
    }
  }, [capabilities.supported, setWebglSupported]);

  if (experienceMode === "overview" || capabilities.supported === false) {
    return (
      <FallbackOverview
        reason={
          capabilities.supported === false
            ? (capabilities.reason ?? "WebGL2 is unavailable on this device.")
            : undefined
        }
      />
    );
  }

  return (
    <ErrorBoundary
      fallback={
        <FallbackOverview reason="An unexpected rendering error occurred; switched to 2D overview." />
      }
    >
      <InteractiveUniverseShell rendererLabel={capabilities.renderer} />
    </ErrorBoundary>
  );
}
