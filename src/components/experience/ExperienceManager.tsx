"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { DevMovementTelemetry } from "@/components/experience/ExperienceCanvas";
import type { PerfSnapshot } from "@/components/experience/PerformanceMonitor";
import { ControlsGuide } from "@/components/interface/ControlsGuide";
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
  const [devTelemetry, setDevTelemetry] = useState<DevMovementTelemetry | null>(null);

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
        onDevTelemetry={IS_DEV ? setDevTelemetry : undefined}
      />

      {/* Non-blocking subtle viewport telemetry & controls overlay */}
      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-ink-secondary">
        <ControlsGuide />
        {perf && (
          <span className="rounded-full border border-border-subtle bg-void/80 px-2.5 py-1 backdrop-blur-sm">
            {perf.fps} FPS • {perf.drawCalls} calls • {perf.geometries} geo • DPR {perf.dpr}
          </span>
        )}
      </div>

      {/* Development-only WebGL & Movement diagnostic panel */}
      {IS_DEV && (
        <div
          aria-label="Development Movement Diagnostics"
          className="pointer-events-none absolute left-3 top-3 space-y-0.5 rounded-lg border border-border-subtle bg-void/85 px-2.5 py-1.5 font-mono text-[10px] text-ink-secondary backdrop-blur-sm"
        >
          <div>
            DEV: webgl2Api={String(capabilities.webgl2Global)} • renderer=
            {rendererName ? "ready" : "initializing"}
          </div>
          {devTelemetry && (
            <>
              <div>
                Keyboard input:{" "}
                <span className={devTelemetry.inputReceived ? "text-emerald-400" : "text-gold-400"}>
                  {devTelemetry.inputReceived ? "RECEIVED" : "NOT RECEIVED"}
                </span>{" "}
                • Key: {devTelemetry.activeKey}
              </div>
              <div>
                Pos: ({devTelemetry.x.toFixed(2)}, {devTelemetry.y.toFixed(2)},{" "}
                {devTelemetry.z.toFixed(2)}) • Vel: {devTelemetry.velocity.toFixed(2)} m/s
              </div>
              <div>
                Grounded: {String(devTelemetry.grounded)} • Cam: {devTelemetry.cameraFollow}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
