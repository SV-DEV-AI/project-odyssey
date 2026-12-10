"use client";

const CONTROL_ITEMS = [
  { keyLabel: "W A S D", action: "Move" },
  { keyLabel: "Arrow Keys", action: "Move" },
  { keyLabel: "Shift", action: "Run" },
  { keyLabel: "Space", action: "Jump" },
] as const;

export function ControlsGuide() {
  return (
    <aside
      aria-label="Gameplay Controls"
      className="pointer-events-none hidden items-center gap-2 rounded-full border border-border-subtle bg-void/80 px-3 py-1.5 text-[10px] text-ink-secondary backdrop-blur-sm sm:inline-flex"
    >
      {CONTROL_ITEMS.map((item) => (
        <span key={item.keyLabel} className="inline-flex items-center gap-1">
          <kbd className="rounded border border-border-gold bg-surface px-1.5 py-0.5 font-mono text-[9px] font-medium text-gold-400">
            {item.keyLabel}
          </kbd>
          <span>{item.action}</span>
        </span>
      ))}
    </aside>
  );
}
