"use client";

/**
 * Lightweight, shadow-free cinematic lighting rig.
 * Pairs a warm key directional light with a cool rim light and midnight-navy
 * hemisphere fill to establish architectural depth without dynamic shadow overhead.
 */
export function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.35} color="#94a3b8" />
      <hemisphereLight args={["#1e293b", "#050811", 0.55]} />
      <directionalLight
        position={[6, 10, 6]}
        intensity={1.65}
        color="#fde68a"
        castShadow={false}
      />
      <directionalLight
        position={[-7, 4, -6]}
        intensity={0.75}
        color="#38bdf8"
        castShadow={false}
      />
    </>
  );
}
