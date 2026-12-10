"use client";

import { create } from "zustand";
import type { ExperienceMode, QualityTier, WorldId } from "@/types/portfolio";

interface OdysseyState {
  activeWorld: WorldId;
  experienceMode: ExperienceMode;
  qualityTier: QualityTier;
  webglSupported: boolean | null;
  isBooting: boolean;
  setActiveWorld: (world: WorldId) => void;
  setExperienceMode: (mode: ExperienceMode) => void;
  setQualityTier: (tier: QualityTier) => void;
  setWebglSupported: (supported: boolean) => void;
  finishBoot: () => void;
}

export const useOdysseyStore = create<OdysseyState>((set) => ({
  activeWorld: "arrival",
  experienceMode: "interactive",
  qualityTier: "high",
  webglSupported: null,
  isBooting: true,
  setActiveWorld: (activeWorld) => set({ activeWorld }),
  setExperienceMode: (experienceMode) => set({ experienceMode }),
  setQualityTier: (qualityTier) => set({ qualityTier }),
  setWebglSupported: (webglSupported) => set({ webglSupported }),
  finishBoot: () => set({ isBooting: false }),
}));
