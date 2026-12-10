"use client";

import { useRef } from "react";
import * as THREE from "three";
import { CameraRig } from "@/components/experience/CameraRig";
import { CharacterController } from "@/components/experience/CharacterController";
import type { CharacterTransformState } from "@/components/experience/CharacterModel";
import {
  PerformanceMonitor,
  type PerfSnapshot,
} from "@/components/experience/PerformanceMonitor";
import type { DevMovementTelemetry } from "@/components/experience/ExperienceCanvas";
import { SceneEnvironment } from "@/components/experience/SceneEnvironment";
import { SceneLighting } from "@/components/experience/SceneLighting";

interface ExperienceSceneProps {
  isActive: boolean;
  dpr: number;
  onDprChange: (nextDpr: number) => void;
  onPerfSample?: (snapshot: PerfSnapshot) => void;
  onDevTelemetry?: (telemetry: DevMovementTelemetry) => void;
}

export function ExperienceScene({
  isActive,
  dpr,
  onDprChange,
  onPerfSample,
  onDevTelemetry,
}: ExperienceSceneProps) {
  const characterTransformRef = useRef<CharacterTransformState>({
    position: new THREE.Vector3(0, 0, 4.2),
    yaw: Math.PI,
    speed: 0,
    locomotion: "idle",
  });

  return (
    <>
      <CameraRig characterRef={characterTransformRef} isActive={isActive} />
      <SceneLighting />
      <SceneEnvironment isActive={isActive} />
      <CharacterController
        transformRef={characterTransformRef}
        isActive={isActive}
        onDevTelemetry={onDevTelemetry}
      />
      <PerformanceMonitor
        dpr={dpr}
        onDprChange={onDprChange}
        onSample={onPerfSample}
      />
    </>
  );
}
