"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { ExperienceScene } from "@/components/experience/ExperienceScene";
import type { PerfSnapshot } from "@/components/experience/PerformanceMonitor";

interface ExperienceCanvasProps {
  isActive: boolean;
  onContextLost: (reason: string) => void;
  onRendererReady?: (rendererName: string) => void;
  onPerfSample?: (snapshot: PerfSnapshot) => void;
  onDevTelemetry?: (telemetry: DevMovementTelemetry) => void;
}

export interface DevMovementTelemetry {
  inputReceived: boolean;
  activeKey: string;
  x: number;
  y: number;
  z: number;
  velocity: number;
  grounded: boolean;
  cameraFollow: string;
}

function readRendererLabel(gl: THREE.WebGLRenderer): string {
  try {
    const context = gl.getContext();
    const debugInfo = context.getExtension("WEBGL_debug_renderer_info");
    if (debugInfo) {
      const value = context.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
      if (typeof value === "string" && value.length > 0) {
        return value;
      }
    }
    return "WebGL2 Renderer Active";
  } catch {
    return "WebGL2 Renderer Active";
  }
}

export default function ExperienceCanvas({
  isActive,
  onContextLost,
  onRendererReady,
  onPerfSample,
  onDevTelemetry,
}: ExperienceCanvasProps) {
  const [dpr, setDpr] = useState(1.25);
  const canvasElRef = useRef<HTMLCanvasElement | null>(null);
  const lostHandlerRef = useRef<((event: Event) => void) | null>(null);
  const isUnmountingRef = useRef(false);
  const onContextLostRef = useRef(onContextLost);
  const onRendererReadyRef = useRef(onRendererReady);

  useEffect(() => {
    onContextLostRef.current = onContextLost;
  }, [onContextLost]);

  useEffect(() => {
    onRendererReadyRef.current = onRendererReady;
  }, [onRendererReady]);

  const handleCreated = useCallback(
    ({ gl }: { gl: THREE.WebGLRenderer }) => {
      isUnmountingRef.current = false;
      const domEl = gl.domElement;
      canvasElRef.current = domEl;
      onRendererReadyRef.current?.(readRendererLabel(gl));

      const handleLost = (event: Event) => {
        event.preventDefault();
        if (!isUnmountingRef.current) {
          onContextLostRef.current("WebGL context was lost; switched to 2D overview.");
        }
      };

      lostHandlerRef.current = handleLost;
      domEl.addEventListener("webglcontextlost", handleLost, false);
    },
    []
  );

  useEffect(() => {
    return () => {
      isUnmountingRef.current = true;
      const domEl = canvasElRef.current;
      const handler = lostHandlerRef.current;
      if (domEl && handler) {
        domEl.removeEventListener("webglcontextlost", handler, false);
      }
      canvasElRef.current = null;
      lostHandlerRef.current = null;
    };
  }, []);

  return (
    <Canvas
      dpr={dpr}
      camera={{ fov: 45, near: 0.1, far: 120, position: [0, 2.65, 10.4] }}
      shadows={false}
      frameloop={isActive ? "always" : "demand"}
      gl={{
        antialias: true,
        powerPreference: "default",
        alpha: false,
        stencil: false,
        depth: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
      onCreated={handleCreated}
      className="h-full w-full"
    >
      <ExperienceScene
        isActive={isActive}
        dpr={dpr}
        onDprChange={setDpr}
        onPerfSample={onPerfSample}
        onDevTelemetry={onDevTelemetry}
      />
    </Canvas>
  );
}
