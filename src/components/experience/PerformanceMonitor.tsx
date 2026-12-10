"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor as DreiPerformanceMonitor } from "@react-three/drei";

export interface PerfSnapshot {
  fps: number;
  drawCalls: number;
  triangles: number;
  geometries: number;
  textures: number;
  dpr: number;
}

interface PerformanceMonitorProps {
  dpr: number;
  onDprChange: (nextDpr: number) => void;
  onSample?: (snapshot: PerfSnapshot) => void;
}

/**
 * Tracks FPS and WebGL renderer memory/draw-call counters using mutable refs
 * to avoid per-frame React re-renders. Emits samples at most once per second.
 */
export function PerformanceMonitor({
  dpr,
  onDprChange,
  onSample,
}: PerformanceMonitorProps) {
  const { gl } = useThree();
  const frameCountRef = useRef(0);
  const lastSampleTimeRef = useRef(0);
  const dprRef = useRef(dpr);
  const onSampleRef = useRef(onSample);

  useEffect(() => {
    dprRef.current = dpr;
  }, [dpr]);

  useEffect(() => {
    onSampleRef.current = onSample;
  }, [onSample]);

  useEffect(() => {
    lastSampleTimeRef.current = performance.now();
  }, []);

  useFrame(() => {
    frameCountRef.current += 1;
    const now = performance.now();
    const elapsed = now - lastSampleTimeRef.current;

    if (elapsed >= 1000) {
      const fps = Math.round((frameCountRef.current * 1000) / elapsed);
      const snapshot: PerfSnapshot = {
        fps,
        drawCalls: gl.info.render.calls,
        triangles: gl.info.render.triangles,
        geometries: gl.info.memory.geometries,
        textures: gl.info.memory.textures,
        dpr: dprRef.current,
      };
      frameCountRef.current = 0;
      lastSampleTimeRef.current = now;
      onSampleRef.current?.(snapshot);
    }
  });

  return (
    <DreiPerformanceMonitor
      bounds={(refreshrate) => (refreshrate > 90 ? [45, 85] : [35, 58])}
      onDecline={() => onDprChange(Math.max(0.75, Number((dpr - 0.25).toFixed(2))))}
      onIncline={() => onDprChange(Math.min(1.5, Number((dpr + 0.25).toFixed(2))))}
    />
  );
}
