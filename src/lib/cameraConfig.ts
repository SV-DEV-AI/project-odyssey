import type { WorldId } from "@/types/portfolio";

export interface ThirdPersonCameraConfig {
  readonly followDistance: number;
  readonly followHeight: number;
  readonly lookAtHeight: number;
  readonly positionDamping: number;
  readonly lookAtDamping: number;
  readonly minFloorY: number;
  readonly pointerSensitivity: number;
  readonly minPitch: number;
  readonly maxPitch: number;
}

export interface WorldCameraPreset {
  readonly followDistance: number;
  readonly followHeight: number;
  readonly lookAtHeight: number;
  readonly defaultYaw: number;
  readonly defaultPitch: number;
}

export const FOLLOW_CAMERA_CONFIG: ThirdPersonCameraConfig = {
  followDistance: 6.2,
  followHeight: 2.65,
  lookAtHeight: 1.25,
  positionDamping: 7.5,
  lookAtDamping: 10.5,
  minFloorY: 0.65,
  pointerSensitivity: 0.0055,
  minPitch: -0.15,
  maxPitch: 0.65,
};

export const WORLD_CAMERA_PRESETS: Record<WorldId, WorldCameraPreset> = {
  arrival: {
    followDistance: 6.2,
    followHeight: 2.65,
    lookAtHeight: 1.25,
    defaultYaw: 0,
    defaultPitch: 0.22,
  },
  production: {
    followDistance: 5.4,
    followHeight: 2.3,
    lookAtHeight: 1.2,
    defaultYaw: 0.55,
    defaultPitch: 0.18,
  },
  beyond: {
    followDistance: 7.4,
    followHeight: 3.3,
    lookAtHeight: 1.35,
    defaultYaw: -0.5,
    defaultPitch: 0.28,
  },
  connect: {
    followDistance: 4.9,
    followHeight: 2.1,
    lookAtHeight: 1.2,
    defaultYaw: 0,
    defaultPitch: 0.16,
  },
};
