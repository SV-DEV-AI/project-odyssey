"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

interface SceneEnvironmentProps {
  isActive: boolean;
}

/**
 * Minimal, original 3D test environment establishing Project Odyssey's
 * midnight-navy & brushed-gold visual language using reused geometries/materials.
 */
export function SceneEnvironment({ isActive }: SceneEnvironmentProps) {
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const monolithRef = useRef<THREE.Mesh>(null);
  const prefersReduced = usePrefersReducedMotion();

  const resources = useMemo(() => {
    const groundGeo = new THREE.CircleGeometry(28, 64);
    const groundMat = new THREE.MeshStandardMaterial({
      color: "#090e1c",
      roughness: 0.85,
      metalness: 0.25,
    });

    const floorRingGeo = new THREE.RingGeometry(4.2, 4.28, 64);
    const floorRingOuterGeo = new THREE.RingGeometry(7.8, 7.85, 64);
    const goldMat = new THREE.MeshStandardMaterial({
      color: "#d4af37",
      roughness: 0.28,
      metalness: 0.85,
      emissive: "#6b4f0b",
      emissiveIntensity: 0.35,
    });

    const monolithGeo = new THREE.BoxGeometry(1.1, 2.8, 1.1);
    const monolithMat = new THREE.MeshStandardMaterial({
      color: "#0f172a",
      roughness: 0.32,
      metalness: 0.72,
    });

    const orbitalRingGeo = new THREE.TorusGeometry(2.15, 0.025, 16, 96);
    const orbitalRingInnerGeo = new THREE.TorusGeometry(1.55, 0.02, 16, 80);

    const pillarGeo = new THREE.CylinderGeometry(0.14, 0.18, 1.2, 16);
    const pillarMat = new THREE.MeshStandardMaterial({
      color: "#162038",
      roughness: 0.45,
      metalness: 0.6,
    });

    return {
      groundGeo,
      groundMat,
      floorRingGeo,
      floorRingOuterGeo,
      goldMat,
      monolithGeo,
      monolithMat,
      orbitalRingGeo,
      orbitalRingInnerGeo,
      pillarGeo,
      pillarMat,
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(resources).forEach((res) => res.dispose());
    };
  }, [resources]);

  useFrame((_, delta) => {
    if (!isActive || prefersReduced) return;
    const dt = Math.min(delta, 0.05);
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += dt * 0.18;
      outerRingRef.current.rotation.x = Math.PI / 3 + Math.sin(performance.now() * 0.0004) * 0.08;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.y -= dt * 0.28;
    }
    if (monolithRef.current) {
      monolithRef.current.rotation.y += dt * 0.12;
    }
  });

  const pillarPositions: readonly [number, number, number][] = [
    [4.2, 0.6, 0],
    [-4.2, 0.6, 0],
    [0, 0.6, -4.2],
    [2.97, 0.6, 2.97],
    [-2.97, 0.6, 2.97],
    [2.97, 0.6, -2.97],
    [-2.97, 0.6, -2.97],
  ];

  return (
    <group>
      <color attach="background" args={["#050811"]} />
      <fogExp2 attach="fog" args={["#050811", 0.042]} />

      {/* Ground Plaza */}
      <mesh
        geometry={resources.groundGeo}
        material={resources.groundMat}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
      />

      {/* Concentric Gold Plaza Rings */}
      <mesh
        geometry={resources.floorRingGeo}
        material={resources.goldMat}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.01, 0]}
      />
      <mesh
        geometry={resources.floorRingOuterGeo}
        material={resources.goldMat}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.01, 0]}
      />

      {/* Subtle Spatial Grid */}
      <gridHelper args={[32, 32, "#334155", "#0f172a"]} position={[0, 0.005, 0]} />

      {/* Central Architectural Monolith */}
      <mesh
        ref={monolithRef}
        geometry={resources.monolithGeo}
        material={resources.monolithMat}
        position={[0, 1.55, 0]}
      />

      {/* Orbital Gold Accents */}
      <mesh
        ref={outerRingRef}
        geometry={resources.orbitalRingGeo}
        material={resources.goldMat}
        position={[0, 1.55, 0]}
        rotation={[Math.PI / 3, 0.2, 0]}
      />
      <mesh
        ref={innerRingRef}
        geometry={resources.orbitalRingInnerGeo}
        material={resources.goldMat}
        position={[0, 1.55, 0]}
        rotation={[-Math.PI / 4, 0.4, 0]}
      />

      {/* Perimeter Waypoint Pillars */}
      {pillarPositions.map((pos, idx) => (
        <mesh
          key={idx}
          geometry={resources.pillarGeo}
          material={resources.pillarMat}
          position={pos}
        />
      ))}
    </group>
  );
}
