"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { PerfSnapshot } from "@/components/experience/PerformanceMonitor";
import type { WebGLCapabilities } from "@/lib/webgl";

const DynamicExperienceCanvas = dynamic(
  () => import("@/components/experience/ExperienceCanvas"),
  {
    ssr: false,
    loading: () => (
      <div
        role="status"
        aria-live="polite"
        className="flex h-full w-full flex-col items-center justify-center bg-void/95 text-center"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-gold-400">
          Initializing 3D Viewport
        </p>
        <p className="mt-2 text-xs text-ink-muted">Loading WebGL rendering pipeline…</p>
      </div>
    ),
  }
);

interface ExperienceManagerProps {
  capabilities: WebGLCapabilities;
  onContextLost: (reason: string) => void;
  onRendererReady?: (rendererName: string) => void;
}

const IS_DEV = process.env.NODE_ENV === "development";

export function ExperienceManager({
  capabilities,
  onContextLost,
  onRendererReady,
}: ExperienceManagerProps) {
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [rendererName, setRendererName] = useState<string | null>(null);
  const [perf, setPerf] = useState<PerfSnapshot | null>(null);

  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  const handleReady = (name: string) => {
    setRendererName(name);
    onRendererReady?.(name);
  };

  return (
    <div className="relative h-[340px] w-full overflow-hidden rounded-2xl border border-border-gold bg-void shadow-[var(--shadow-card)] sm:h-[420px]">
      <DynamicExperienceCanvas
        isActive={isTabVisible}
        onContextLost={onContextLost}
        onRendererReady={handleReady}
        onPerfSample={setPerf}
      />

      {/* Non-blocking subtle viewport telemetry overlay */}
      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-ink-secondary">
        <span className="rounded-full border border-border-subtle bg-void/80 px-2.5 py-1 backdrop-blur-sm">
          R3F v9 • Phase 02 Test Stage
        </span>
        {perf && (
          <span className="rounded-full border border-border-subtle bg-void/80 px-2.5 py-1 backdrop-blur-sm">
            {perf.fps} FPS • {perf.drawCalls} calls • {perf.geometries} geo • DPR {perf.dpr}
          </span>
        )}
      </div>

      {/* Development-only WebGL diagnostic pill */}
      {IS_DEV && (
        <div className="pointer-events-none absolute left-3 top-3 rounded-lg border border-border-subtle bg-void/85 px-2.5 py-1 font-mono text-[10px] text-ink-secondary backdrop-blur-sm">
          DEV: webgl2Api={String(capabilities.webgl2Global)} • renderer=
          {rendererName ? "ready" : "initializing"}
        </div>
      )}
    </div>
  );
}
