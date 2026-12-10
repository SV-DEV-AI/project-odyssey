"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useCharacterInput } from "@/hooks/useCharacterInput";
import {
  CharacterModel,
  type CharacterTransformState,
} from "@/components/experience/CharacterModel";
import type { DevMovementTelemetry } from "@/components/experience/ExperienceCanvas";
import { useOdysseyStore } from "@/store/useOdysseyStore";

const WALK_SPEED = 4.2;
const RUN_SPEED = 7.6;
const ACCELERATION = 18.0;
const DECELERATION = 14.0;
const TURN_SPEED = 11.0;
const JUMP_IMPULSE = 6.8;
const GRAVITY = 19.5;
const MONOLITH_COLLISION_RADIUS = 1.25;
const PLAZA_MAX_RADIUS = 22.0;

// Reusable module-scoped scratch vectors (zero per-frame allocations)
const _camForward = new THREE.Vector3();
const _camRight = new THREE.Vector3();
const _moveDir = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);

function shortestAngleDiff(from: number, to: number): number {
  let diff = (to - from) % (Math.PI * 2);
  if (diff > Math.PI) diff -= Math.PI * 2;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

interface CharacterControllerProps {
  transformRef: React.RefObject<CharacterTransformState>;
  isActive: boolean;
  onDevTelemetry?: (telemetry: DevMovementTelemetry) => void;
}

export function CharacterController({
  transformRef,
  isActive,
  onDevTelemetry,
}: CharacterControllerProps) {
  const { camera } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const inputRef = useCharacterInput(isActive);

  const velocityXZRef = useRef(new THREE.Vector2(0, 0));
  const verticalVelRef = useRef(0);
  const isGroundedRef = useRef(true);
  const jumpConsumedRef = useRef(false);
  const lastTelemetryRef = useRef(0);

  useFrame((_, delta) => {
    if (!isActive || !groupRef.current) return;

    const dt = Math.min(delta, 0.05);
    const input = inputRef.current;
    const state = transformRef.current;

    // 1. Compute camera-relative horizontal basis
    camera.getWorldDirection(_camForward);
    _camForward.y = 0;
    if (_camForward.lengthSq() < 1e-6) {
      _camForward.set(0, 0, -1);
    } else {
      _camForward.normalize();
    }
    _camRight.crossVectors(_camForward, _up).normalize();

    // 2. Normalized directional input
    const moveZ = (input.forward ? 1 : 0) - (input.backward ? 1 : 0);
    const moveX = (input.right ? 1 : 0) - (input.left ? 1 : 0);

    _moveDir.set(0, 0, 0);
    _moveDir.addScaledVector(_camForward, moveZ);
    _moveDir.addScaledVector(_camRight, moveX);

    const hasMoveInput = _moveDir.lengthSq() > 0;
    if (hasMoveInput) {
      _moveDir.normalize();
    }

    // 3. Smooth horizontal acceleration & deceleration
    const maxSpeed = input.run ? RUN_SPEED : WALK_SPEED;
    const targetVx = hasMoveInput ? _moveDir.x * maxSpeed : 0;
    const targetVz = hasMoveInput ? _moveDir.z * maxSpeed : 0;
    const rate = hasMoveInput ? ACCELERATION : DECELERATION;
    const blend = 1 - Math.exp(-rate * dt);

    velocityXZRef.current.x = THREE.MathUtils.lerp(velocityXZRef.current.x, targetVx, blend);
    velocityXZRef.current.y = THREE.MathUtils.lerp(velocityXZRef.current.y, targetVz, blend);

    // Clamp tiny residual drift
    if (!hasMoveInput && velocityXZRef.current.lengthSq() < 0.0025) {
      velocityXZRef.current.set(0, 0);
    }

    // 4. Jump impulse (single jump while grounded; requires key release before next)
    if (!input.jump) {
      jumpConsumedRef.current = false;
    } else if (isGroundedRef.current && !jumpConsumedRef.current) {
      verticalVelRef.current = JUMP_IMPULSE;
      isGroundedRef.current = false;
      jumpConsumedRef.current = true;
    }

    // 5. Apply gravity & integrate position
    if (!isGroundedRef.current) {
      verticalVelRef.current -= GRAVITY * dt;
    }

    state.position.x += velocityXZRef.current.x * dt;
    state.position.z += velocityXZRef.current.y * dt;
    state.position.y += verticalVelRef.current * dt;

    if (state.position.y <= 0) {
      state.position.y = 0;
      verticalVelRef.current = 0;
      isGroundedRef.current = true;
    }

    // 6. Lightweight cylindrical collision around central monolith & plaza boundary
    const distFromOrigin = Math.hypot(state.position.x, state.position.z);
    if (distFromOrigin < MONOLITH_COLLISION_RADIUS && distFromOrigin > 1e-5) {
      const push = MONOLITH_COLLISION_RADIUS / distFromOrigin;
      state.position.x *= push;
      state.position.z *= push;
    } else if (distFromOrigin > PLAZA_MAX_RADIUS) {
      const clamp = PLAZA_MAX_RADIUS / distFromOrigin;
      state.position.x *= clamp;
      state.position.z *= clamp;
    }

    // 7. Smooth character rotation toward movement direction
    const horizontalSpeed = velocityXZRef.current.length();
    state.speed = horizontalSpeed;

    if (hasMoveInput) {
      const targetYaw = Math.atan2(_moveDir.x, _moveDir.z);
      const diff = shortestAngleDiff(state.yaw, targetYaw);
      state.yaw += diff * Math.min(1, TURN_SPEED * dt);
    }

    // 8. Locomotion state
    if (!isGroundedRef.current) {
      state.locomotion = "jump";
    } else if (horizontalSpeed > WALK_SPEED + 1.0) {
      state.locomotion = "run";
    } else if (horizontalSpeed > 0.25) {
      state.locomotion = "walk";
    } else {
      state.locomotion = "idle";
    }

    // 9. Apply to scene graph
    groupRef.current.position.copy(state.position);
    groupRef.current.rotation.y = state.yaw;

    // 10. Development-only throttled telemetry (10Hz max)
    if (process.env.NODE_ENV === "development" && onDevTelemetry) {
      const now = performance.now();
      if (now - lastTelemetryRef.current >= 100) {
        lastTelemetryRef.current = now;
        onDevTelemetry({
          inputReceived: input.receivedAny,
          activeKey: input.activeKey,
          x: Number(state.position.x.toFixed(2)),
          y: Number(state.position.y.toFixed(2)),
          z: Number(state.position.z.toFixed(2)),
          velocity: Number(horizontalSpeed.toFixed(2)),
          grounded: isGroundedRef.current,
          cameraFollow: `active (${useOdysseyStore.getState().activeWorld})`,
        });
      }
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 4.2]}>
      <CharacterModel transformRef={transformRef} isActive={isActive} />
    </group>
  );
}
