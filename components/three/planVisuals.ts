import type { ServiceModel } from "./ServiceIcons3D";

/**
 * Which 3D objects each plan's hero shows: the big one in the middle, the ones around it,
 * and how they move ("float" in place or "orbit" around the centre). Keyed by plan slug.
 * The panel and the membership card look the same for every plan.
 */
export type PlanVisual = {
  center: ServiceModel;
  around: ServiceModel[];
  motion: "float" | "orbit";
};

export const planVisuals: Record<string, PlanVisual> = {
  individual: { center: "heart", around: ["shield", "stethoscope", "tube", "capsule"], motion: "float" },
  "floater-2a": { center: "shield", around: ["heart", "headset", "capsule", "coins"], motion: "orbit" },
  "floater-2b": { center: "stethoscope", around: ["heart", "tube", "shield", "capsule", "coins"], motion: "float" },
  "floater-2c": { center: "heart", around: ["shield", "headset", "stethoscope", "tube", "capsule", "coins"], motion: "orbit" },
  "exec-floater": { center: "medal", around: ["heart", "shield", "stethoscope", "headset", "lock", "coins", "tube"], motion: "orbit" },
};

export const visualFor = (slug: string) => planVisuals[slug] ?? planVisuals.individual;
