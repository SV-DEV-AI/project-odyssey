"use client";

import { CameraRig } from "@/components/experience/CameraRig";
import {
  PerformanceMonitor,
  type PerfSnapshot,
} from "@/components/experience/PerformanceMonitor";
import { SceneEnvironment } from "@/components/experience/SceneEnvironment";
import { SceneLighting } from "@/components/experience/SceneLighting";

interface ExperienceSceneProps {
  isActive: boolean;
  dpr: number;
  onDprChange: (nextDpr: number) => void;
  onPerfSample?: (snapshot: PerfSnapshot) => void;
}

export function ExperienceScene({
  isActive,
  dpr,
  onDprChange,
  onPerfSample,
}: ExperienceSceneProps) {
  return (
    <>
      <CameraRig isActive={isActive} />
      <SceneLighting />
      <SceneEnvironment isActive={isActive} />
      <PerformanceMonitor
        dpr={dpr}
        onDprChange={onDprChange}
        onSample={onPerfSample}
      />
    </>
  );
}
