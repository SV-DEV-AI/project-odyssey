"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { ExperienceScene } from "@/components/experience/ExperienceScene";
import type { PerfSnapshot } from "@/components/experience/PerformanceMonitor";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

interface ExperienceCanvasProps {
  isActive: boolean;
  powerPreference: WebGLPowerPreference;
  onContextLost: (reason: string) => void;
  onRendererReady?: (ready: boolean) => void;
  onPerfSample?: (snapshot: PerfSnapshot) => void;
}

export default function ExperienceCanvas({
  isActive,
  powerPreference,
  onContextLost,
  onRendererReady,
  onPerfSample,
}: ExperienceCanvasProps) {
  const [dpr, setDpr] = useState(1.25);
  const prefersReduced = usePrefersReducedMotion();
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
      onRendererReadyRef.current?.(true);

      const handleLost = (event: Event) => {
        event.preventDefault();
        if (!isUnmountingRef.current) {
          onRendererReadyRef.current?.(false);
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
      camera={{ fov: 45, near: 0.1, far: 120, position: [0, 3.1, 8.8] }}
      shadows={false}
      frameloop={isActive && !prefersReduced ? "always" : "demand"}
      gl={{
        antialias: true,
        powerPreference,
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
      />
    </Canvas>
  );
}
