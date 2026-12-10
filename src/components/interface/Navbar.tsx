"use client";

import { useState } from "react";
import { WORLDS_BLUEPRINT } from "@/data/worlds";
import { PROFILE_DATA } from "@/data/profile";
import { useOdysseyStore } from "@/store/useOdysseyStore";
import { ActionButton } from "@/components/common/ActionButton";

export function Navbar() {
  const activeWorld = useOdysseyStore((s) => s.activeWorld);
  const setActiveWorld = useOdysseyStore((s) => s.setActiveWorld);
  const experienceMode = useOdysseyStore((s) => s.experienceMode);
  const setExperienceMode = useOdysseyStore((s) => s.setExperienceMode);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-void/85 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-gold-500 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-void"
      >
        Skip to main content
      </a>

      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-[var(--spacing-container)] items-center justify-between gap-4 px-4 py-3 sm:px-6"
      >
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.7)]"
          />
          <div>
            <p className="font-display text-lg font-semibold leading-none text-ink-primary">
              {PROFILE_DATA.name}
            </p>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-gold-400">
              Project Odyssey
            </p>
          </div>
        </div>

        {/* Desktop World Selector */}
        <div className="hidden items-center gap-1 rounded-full border border-border-subtle bg-obsidian/90 p-1 lg:flex">
          {WORLDS_BLUEPRINT.map((world) => {
            const isActive = activeWorld === world.id;
            return (
              <button
                key={world.id}
                type="button"
                onClick={(e) => {
                  setActiveWorld(world.id);
                  setExperienceMode("interactive");
                  if (e.detail > 0) e.currentTarget.blur();
                }}
                aria-current={isActive ? "step" : undefined}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "bg-gold-500 text-void"
                    : "text-ink-secondary hover:text-ink-primary"
                }`}
              >
                {world.title}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <ActionButton
            variant={experienceMode === "overview" ? "primary" : "secondary"}
            size="sm"
            onClick={(e) => {
              setExperienceMode(experienceMode === "overview" ? "interactive" : "overview");
              if (e.detail > 0) e.currentTarget.blur();
            }}
            aria-pressed={experienceMode === "overview"}
          >
            {experienceMode === "overview" ? "Universe Shell" : "Recruiter Overview"}
          </ActionButton>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-world-nav"
            aria-label="Toggle world navigation"
            className="inline-flex items-center justify-center rounded-full border border-border-subtle bg-surface px-3 py-1.5 text-xs font-medium text-ink-primary lg:hidden cursor-pointer"
          >
            {mobileMenuOpen ? "Close" : "Worlds"}
          </button>
        </div>
      </nav>

      {/* Mobile World Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-world-nav"
          className="border-t border-border-subtle bg-obsidian px-4 py-3 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {WORLDS_BLUEPRINT.map((world) => {
              const isActive = activeWorld === world.id;
              return (
                <button
                  key={world.id}
                  type="button"
                  onClick={() => {
                    setActiveWorld(world.id);
                    setExperienceMode("interactive");
                    setMobileMenuOpen(false);
                  }}
                  className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                    isActive
                      ? "border-gold-400 bg-surface-elevated text-gold-400"
                      : "border-border-subtle bg-surface/60 text-ink-secondary"
                  }`}
                >
                  <span className="block font-mono text-[10px] uppercase tracking-wider opacity-75">
                    {world.indexLabel}
                  </span>
                  <span className="font-medium text-ink-primary">{world.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
