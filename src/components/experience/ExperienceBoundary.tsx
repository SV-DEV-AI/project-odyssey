"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion } from "motion/react";
import { ErrorBoundary } from "@/components/common/ErrorBoundary";
import { ActionButton, ActionLink } from "@/components/common/ActionButton";
import { ExperienceManager } from "@/components/experience/ExperienceManager";
import { FallbackOverview } from "@/components/interface/FallbackOverview";
import { PROFILE_DATA, CONTACT_DATA } from "@/data/profile";
import { WORLDS_BLUEPRINT } from "@/data/worlds";
import { checkWebGL2Support, type WebGLCapabilities } from "@/lib/webgl";
import { useOdysseyStore } from "@/store/useOdysseyStore";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

let cachedWebGL: WebGLCapabilities | null = null;
const SERVER_WEBGL: WebGLCapabilities = {
  status: "ssr",
  webgl2Global: false,
};

function subscribeNoop(): () => void {
  return () => {};
}

function getWebGLSnapshot() {
  if (!cachedWebGL) {
    cachedWebGL = checkWebGL2Support();
  }
  return cachedWebGL;
}

function getServerWebGLSnapshot() {
  return SERVER_WEBGL;
}

function InteractiveUniverseShell({
  capabilities,
  onContextLost,
}: {
  capabilities: WebGLCapabilities;
  onContextLost: (reason: string) => void;
}) {
  const activeWorld = useOdysseyStore((s) => s.activeWorld);
  const setActiveWorld = useOdysseyStore((s) => s.setActiveWorld);
  const setExperienceMode = useOdysseyStore((s) => s.setExperienceMode);
  const prefersReduced = usePrefersReducedMotion();
  const [rendererLabel, setRendererLabel] = useState<string | null>(null);

  const currentBlueprint =
    WORLDS_BLUEPRINT.find((w) => w.id === activeWorld) ?? WORLDS_BLUEPRINT[0]!;

  return (
    <div className="mx-auto max-w-[var(--spacing-container)] px-4 py-10 sm:px-6 sm:py-14">
      <motion.section
        aria-labelledby="odyssey-hero-title"
        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReduced ? 0.01 : 0.45 }}
        className="relative overflow-hidden rounded-3xl border border-border-subtle bg-obsidian/90 p-6 shadow-[var(--shadow-card)] sm:p-10"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-border-gold bg-surface px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-gold-400">
            Phase 03 • Character & Camera Mechanics
          </span>
          <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-border-subtle bg-surface/80 px-3 py-1 font-mono text-[11px] text-emerald-400">
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
            <span className="truncate">
              {rendererLabel ? `WebGL2 Ready (${rendererLabel})` : "Initializing WebGL2…"}
            </span>
          </span>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_1.15fr] lg:items-center">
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

            <div className="rounded-xl border border-border-subtle bg-surface/70 p-3.5 text-xs text-ink-secondary">
              <span className="font-mono uppercase tracking-wider text-gold-400">
                Active Camera Preset:
              </span>{" "}
              {currentBlueprint.indexLabel} — {currentBlueprint.title}
            </div>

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

          <ExperienceManager
            capabilities={capabilities}
            onContextLost={onContextLost}
            onRendererReady={setRendererLabel}
          />
        </div>
      </motion.section>

      {/* Semantic Sector Selector (accessible navigation outside 3D canvas) */}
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
            Select a sector to reposition the 3D camera rig preset.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WORLDS_BLUEPRINT.map((world) => {
            const isSelected = world.id === activeWorld;
            return (
              <button
                key={world.id}
                type="button"
                onClick={(e) => {
                  setActiveWorld(world.id);
                  if (e.detail > 0) e.currentTarget.blur();
                }}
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
  const [contextLossReason, setContextLossReason] = useState<string | null>(null);
  const [renderError, setRenderError] = useState<string | null>(null);
  const capabilities = useSyncExternalStore(
    subscribeNoop,
    getWebGLSnapshot,
    getServerWebGLSnapshot
  );

  useEffect(() => {
    if (capabilities.status !== "ssr") {
      setWebglSupported(capabilities.status === "supported");
    }
  }, [capabilities.status, setWebglSupported]);

  if (
    experienceMode === "overview" ||
    capabilities.status === "unsupported" ||
    contextLossReason ||
    renderError
  ) {
    const publicReason = contextLossReason
      ? "WebGL context was lost; switched to 2D overview."
      : renderError
        ? "3D renderer could not be initialized; switched to 2D overview."
        : capabilities.status === "unsupported"
          ? "WebGL2 is unavailable in this browser or hardware configuration."
          : undefined;

    return (
      <FallbackOverview
        reason={
          process.env.NODE_ENV === "development"
            ? (contextLossReason ??
              renderError ??
              (capabilities.status === "unsupported" ? capabilities.reason : undefined))
            : publicReason
        }
        devDiagnostics={capabilities}
      />
    );
  }

  return (
    <ErrorBoundary
      onError={(err) => setRenderError(err.message || "Three.js renderer initialization failed.")}
      fallback={
        <FallbackOverview
          reason="3D renderer could not be initialized; switched to 2D overview."
          devDiagnostics={capabilities}
        />
      }
    >
      <InteractiveUniverseShell
        capabilities={capabilities}
        onContextLost={setContextLossReason}
      />
    </ErrorBoundary>
  );
}
