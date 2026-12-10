"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useOdysseyStore } from "@/store/useOdysseyStore";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";
import type { WorldId } from "@/types/portfolio";

const WORLD_CAMERA_PRESETS: Record<
  WorldId,
  { position: [number, number, number]; target: [number, number, number] }
> = {
  arrival: { position: [0, 3.1, 8.8], target: [0, 1.35, 0] },
  production: { position: [5.4, 2.8, 7.2], target: [0, 1.35, 0] },
  beyond: { position: [-4.8, 4.0, 7.8], target: [0, 1.55, 0] },
  connect: { position: [0, 2.4, 6.8], target: [0, 1.45, 0] },
};

const _targetPos = new THREE.Vector3();
const _lookAtPos = new THREE.Vector3();

interface CameraRigProps {
  isActive: boolean;
}

/**
 * Reusable perspective camera rig with smooth preset interpolation per sector
 * and zero per-frame object allocations.
 */
export function CameraRig({ isActive }: CameraRigProps) {
  const { camera } = useThree();
  const prefersReduced = usePrefersReducedMotion();
  const currentLookAt = useRef(new THREE.Vector3(0, 1.35, 0));

  useFrame((state, delta) => {
    const activeWorld = useOdysseyStore.getState().activeWorld;
    const preset = WORLD_CAMERA_PRESETS[activeWorld];

    const swayX =
      isActive && !prefersReduced ? Math.sin(state.clock.elapsedTime * 0.35) * 0.28 : 0;
    const swayY =
      isActive && !prefersReduced ? Math.cos(state.clock.elapsedTime * 0.25) * 0.12 : 0;

    _targetPos.set(
      preset.position[0] + swayX,
      preset.position[1] + swayY,
      preset.position[2]
    );
    _lookAtPos.set(preset.target[0], preset.target[1], preset.target[2]);

    if (prefersReduced) {
      camera.position.copy(_targetPos);
      currentLookAt.current.copy(_lookAtPos);
    } else {
      const alpha = 1 - Math.exp(-3.2 * Math.min(delta, 0.05));
      camera.position.lerp(_targetPos, alpha);
      currentLookAt.current.lerp(_lookAtPos, alpha);
    }

    camera.lookAt(currentLookAt.current);
  });

  return null;
}
