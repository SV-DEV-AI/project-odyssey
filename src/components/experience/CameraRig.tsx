"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { FOLLOW_CAMERA_CONFIG, WORLD_CAMERA_PRESETS } from "@/lib/cameraConfig";
import { useOdysseyStore } from "@/store/useOdysseyStore";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";
import type { CharacterTransformState } from "@/components/experience/CharacterModel";
import type { WorldId } from "@/types/portfolio";

const _desiredPos = new THREE.Vector3();
const _desiredLookAt = new THREE.Vector3();

interface CameraRigProps {
  characterRef: React.RefObject<CharacterTransformState>;
  isActive: boolean;
}

/**
 * Third-person follow camera with smooth exponential damping, configurable
 * world presets, floor-clipping guard, and optional pointer-drag orbit.
 */
export function CameraRig({ characterRef, isActive }: CameraRigProps) {
  const { camera, gl } = useThree();
  const prefersReduced = usePrefersReducedMotion();

  const currentLookAt = useRef(new THREE.Vector3(0, 1.25, 4.2));
  const orbitYawRef = useRef(WORLD_CAMERA_PRESETS.arrival.defaultYaw);
  const orbitPitchRef = useRef(WORLD_CAMERA_PRESETS.arrival.defaultPitch);
  const lastWorldRef = useRef<WorldId>(useOdysseyStore.getState().activeWorld);
  const isDraggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });

  // Optional pointer-drag orbit on canvas (no pointer lock, cleans up on unmount)
  useEffect(() => {
    const domEl = gl.domElement;

    const handlePointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      isDraggingRef.current = true;
      lastPointerRef.current.x = event.clientX;
      lastPointerRef.current.y = event.clientY;
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!isDraggingRef.current || !isActive) return;
      const dx = event.clientX - lastPointerRef.current.x;
      const dy = event.clientY - lastPointerRef.current.y;
      lastPointerRef.current.x = event.clientX;
      lastPointerRef.current.y = event.clientY;

      orbitYawRef.current -= dx * FOLLOW_CAMERA_CONFIG.pointerSensitivity;
      orbitPitchRef.current = THREE.MathUtils.clamp(
        orbitPitchRef.current + dy * FOLLOW_CAMERA_CONFIG.pointerSensitivity,
        FOLLOW_CAMERA_CONFIG.minPitch,
        FOLLOW_CAMERA_CONFIG.maxPitch
      );
    };

    const handlePointerUp = () => {
      isDraggingRef.current = false;
    };

    domEl.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("blur", handlePointerUp);

    return () => {
      domEl.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("blur", handlePointerUp);
    };
  }, [gl, isActive]);

  useFrame((_, delta) => {
    const activeWorld = useOdysseyStore.getState().activeWorld;
    const preset = WORLD_CAMERA_PRESETS[activeWorld];

    // Apply preset yaw/pitch when user switches destination sector
    if (lastWorldRef.current !== activeWorld) {
      lastWorldRef.current = activeWorld;
      orbitYawRef.current = preset.defaultYaw;
      orbitPitchRef.current = preset.defaultPitch;
    }

    const charPos = characterRef.current.position;
    const yaw = orbitYawRef.current;
    const pitch = orbitPitchRef.current;
    const dist = preset.followDistance;

    // Spherical offset behind character
    const horizDist = dist * Math.cos(pitch);
    const vertOffset = preset.followHeight + dist * Math.sin(pitch) * 0.45;

    _desiredPos.set(
      charPos.x + Math.sin(yaw) * horizDist,
      Math.max(FOLLOW_CAMERA_CONFIG.minFloorY, charPos.y + vertOffset),
      charPos.z + Math.cos(yaw) * horizDist
    );

    // Prevent camera from clipping into central monolith
    const camOriginDist = Math.hypot(_desiredPos.x, _desiredPos.z);
    if (camOriginDist < 1.8 && camOriginDist > 1e-4) {
      const push = 1.8 / camOriginDist;
      _desiredPos.x *= push;
      _desiredPos.z *= push;
    }

    _desiredLookAt.set(
      charPos.x,
      charPos.y + preset.lookAtHeight,
      charPos.z
    );

    if (prefersReduced || !isActive) {
      camera.position.copy(_desiredPos);
      currentLookAt.current.copy(_desiredLookAt);
    } else {
      const dt = Math.min(delta, 0.05);
      const posAlpha = 1 - Math.exp(-FOLLOW_CAMERA_CONFIG.positionDamping * dt);
      const lookAlpha = 1 - Math.exp(-FOLLOW_CAMERA_CONFIG.lookAtDamping * dt);
      camera.position.lerp(_desiredPos, posAlpha);
      currentLookAt.current.lerp(_desiredLookAt, lookAlpha);
    }

    camera.lookAt(currentLookAt.current);
  });

  return null;
}
