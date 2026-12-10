"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type CharacterLocomotionState = "idle" | "walk" | "run" | "jump";

export interface CharacterTransformState {
  position: THREE.Vector3;
  yaw: number;
  speed: number;
  locomotion: CharacterLocomotionState;
}

interface CharacterModelProps {
  transformRef: React.RefObject<CharacterTransformState>;
  isActive: boolean;
}

/**
 * Lightweight procedural humanoid explorer silhouette in midnight-navy and
 * brushed-gold accents. Limb swing is driven directly via refs in useFrame.
 */
export function CharacterModel({ transformRef, isActive }: CharacterModelProps) {
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const torsoRef = useRef<THREE.Group>(null);
  const phaseRef = useRef(0);

  const resources = useMemo(() => {
    const suitMat = new THREE.MeshStandardMaterial({
      color: "#1e293b",
      roughness: 0.42,
      metalness: 0.55,
    });
    const trimMat = new THREE.MeshStandardMaterial({
      color: "#334155",
      roughness: 0.38,
      metalness: 0.65,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: "#d4af37",
      roughness: 0.25,
      metalness: 0.85,
      emissive: "#85620c",
      emissiveIntensity: 0.4,
    });
    const visorMat = new THREE.MeshStandardMaterial({
      color: "#fbbf24",
      roughness: 0.18,
      metalness: 0.9,
      emissive: "#d97706",
      emissiveIntensity: 0.55,
    });

    const headGeo = new THREE.BoxGeometry(0.32, 0.32, 0.34);
    const visorGeo = new THREE.BoxGeometry(0.26, 0.1, 0.06);
    const torsoGeo = new THREE.BoxGeometry(0.46, 0.56, 0.26);
    const coreGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.04, 16);
    const shoulderGeo = new THREE.BoxGeometry(0.56, 0.12, 0.28);
    const armGeo = new THREE.CapsuleGeometry(0.065, 0.34, 6, 10);
    const legGeo = new THREE.CapsuleGeometry(0.075, 0.38, 6, 10);
    const bootGeo = new THREE.BoxGeometry(0.14, 0.1, 0.22);

    return {
      suitMat,
      trimMat,
      goldMat,
      visorMat,
      headGeo,
      visorGeo,
      torsoGeo,
      coreGeo,
      shoulderGeo,
      armGeo,
      legGeo,
      bootGeo,
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(resources).forEach((res) => res.dispose());
    };
  }, [resources]);

  useFrame((_, delta) => {
    if (!isActive) return;
    const state = transformRef.current;
    const dt = Math.min(delta, 0.05);
    const speed = state.speed;
    const isMoving = speed > 0.25;

    if (state.locomotion === "jump") {
      // Subtle airborne tuck
      if (leftLegRef.current) leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, 0.35, dt * 10);
      if (rightLegRef.current) rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, -0.25, dt * 10);
      if (leftArmRef.current) leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -0.45, dt * 10);
      if (rightArmRef.current) rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -0.45, dt * 10);
      return;
    }

    if (isMoving) {
      const freq = state.locomotion === "run" ? 12.5 : 8.0;
      const amp = state.locomotion === "run" ? 0.65 : 0.42;
      phaseRef.current += dt * freq;
      const swing = Math.sin(phaseRef.current) * amp;

      if (leftLegRef.current) leftLegRef.current.rotation.x = swing;
      if (rightLegRef.current) rightLegRef.current.rotation.x = -swing;
      if (leftArmRef.current) leftArmRef.current.rotation.x = -swing * 0.8;
      if (rightArmRef.current) rightArmRef.current.rotation.x = swing * 0.8;
      if (torsoRef.current) {
        torsoRef.current.position.y = 0.96 + Math.abs(Math.cos(phaseRef.current)) * 0.035;
      }
    } else {
      const settle = Math.min(1, dt * 10);
      if (leftLegRef.current) leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, 0, settle);
      if (rightLegRef.current) rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, 0, settle);
      if (leftArmRef.current) leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, 0, settle);
      if (rightArmRef.current) rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, 0, settle);
      if (torsoRef.current) {
        torsoRef.current.position.y = THREE.MathUtils.lerp(torsoRef.current.position.y, 0.96, settle);
      }
    }
  });

  return (
    <group>
      {/* Upper Body & Head */}
      <group ref={torsoRef} position={[0, 0.96, 0]}>
        <mesh geometry={resources.torsoGeo} material={resources.suitMat} />
        <mesh
          geometry={resources.shoulderGeo}
          material={resources.trimMat}
          position={[0, 0.24, 0]}
        />
        {/* Chest Gold Core */}
        <mesh
          geometry={resources.coreGeo}
          material={resources.goldMat}
          position={[0, 0.08, 0.14]}
          rotation={[Math.PI / 2, 0, 0]}
        />

        {/* Head & Visor (+Z faces forward) */}
        <group position={[0, 0.48, 0]}>
          <mesh geometry={resources.headGeo} material={resources.trimMat} />
          <mesh
            geometry={resources.visorGeo}
            material={resources.visorMat}
            position={[0, 0.02, 0.16]}
          />
        </group>

        {/* Left Arm */}
        <group ref={leftArmRef} position={[-0.33, 0.22, 0]}>
          <mesh
            geometry={resources.armGeo}
            material={resources.suitMat}
            position={[0, -0.22, 0]}
          />
        </group>

        {/* Right Arm */}
        <group ref={rightArmRef} position={[0.33, 0.22, 0]}>
          <mesh
            geometry={resources.armGeo}
            material={resources.suitMat}
            position={[0, -0.22, 0]}
          />
        </group>
      </group>

      {/* Left Leg */}
      <group ref={leftLegRef} position={[-0.13, 0.66, 0]}>
        <mesh
          geometry={resources.legGeo}
          material={resources.trimMat}
          position={[0, -0.27, 0]}
        />
        <mesh
          geometry={resources.bootGeo}
          material={resources.goldMat}
          position={[0, -0.58, 0.03]}
        />
      </group>

      {/* Right Leg */}
      <group ref={rightLegRef} position={[0.13, 0.66, 0]}>
        <mesh
          geometry={resources.legGeo}
          material={resources.trimMat}
          position={[0, -0.27, 0]}
        />
        <mesh
          geometry={resources.bootGeo}
          material={resources.goldMat}
          position={[0, -0.58, 0.03]}
        />
      </group>
    </group>
  );
}
