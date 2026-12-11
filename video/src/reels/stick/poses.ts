import type { Pose } from "./rig";

const base: Pose = { lean: 0, head: 0, lUA: -14, lFA: 0, rUA: 14, rFA: 0, lTh: -8, lSh: 0, rTh: 8, rSh: 0, lift: 0 };
const p = (o: Partial<Pose>): Pose => ({ ...base, ...o });

export const STAND = base;

/** Hook dance: cups up, bounce, side-steps. Mirrors keep it balanced. */
export const DANCE: Pose[] = [
  p({ lUA: -150, lFA: -10, rUA: 150, rFA: 10, lTh: -16, rTh: 16, head: -6 }),
  p({ lUA: -55, lFA: -100, rUA: 55, rFA: 100, lTh: -32, lSh: 44, rTh: 32, rSh: -44, head: 8 }),
  p({ lean: 12, head: 10, lUA: 95, lFA: 40, rUA: 130, rFA: 30, lTh: -4, lSh: 4, rTh: 52, rSh: -70 }),
  p({ lUA: -55, lFA: -100, rUA: 55, rFA: 100, lTh: -32, lSh: 44, rTh: 32, rSh: -44, head: -8 }),
  p({ lean: -12, head: -10, lUA: -130, lFA: -30, rUA: -95, rFA: -40, lTh: -52, lSh: 70, rTh: 4, rSh: -4 }),
  p({ lUA: -55, lFA: -100, rUA: 55, rFA: 100, lTh: -32, lSh: 44, rTh: 32, rSh: -44, head: 6 }),
];

export const SHRUG = p({ lUA: -40, lFA: -95, rUA: 40, rFA: 95, head: 14, lTh: -10, rTh: 10 });
export const TOSS = p({ lUA: -20, lFA: 0, rUA: 150, rFA: 10, lean: -4, head: -8 });

/** Arm reaching right, holding something at chest height. */
export const REACH_RIGHT = p({ rUA: 95, rFA: 0, lUA: -12, lean: 4 });
/** Arm reaching left. */
export const REACH_LEFT = p({ lUA: -95, lFA: 0, rUA: 12, lean: -4 });
/** Looking at a phone held in the right hand. */
export const LOOK_PHONE = p({ rUA: 30, rFA: 120, head: 12, lUA: -12 });

export const CHEER_UP = p({ lUA: -160, lFA: -5, rUA: 165, rFA: 5, lTh: -14, rTh: 14, head: -4 });
export const CHEER_DOWN = p({ lUA: -120, lFA: -30, rUA: 125, rFA: 30, lTh: -26, lSh: 34, rTh: 26, rSh: -34 });

/** Walk cycle (two key poses, mirrored). */
export const WALK: Pose[] = [
  p({ lTh: -24, lSh: 8, rTh: 24, rSh: 4, lUA: 18, rUA: -18, lean: 3 }),
  p({ lTh: 0, lSh: 22, rTh: 0, rSh: 0, lUA: 0, rUA: 0, lean: 3, lift: -6 }),
  p({ lTh: 24, lSh: 4, rTh: -24, rSh: 8, lUA: -18, rUA: 18, lean: 3 }),
  p({ lTh: 0, lSh: 0, rTh: 0, rSh: 22, lUA: 0, rUA: 0, lean: 3, lift: -6 }),
];

export const IDLE: Pose[] = [
  p({}),
  p({ lTh: -12, lSh: 14, rTh: 12, rSh: -14, head: 4 }),
];

/** Second dance (arm waves + shuffle) so a crowd doesn't move in lockstep. */
export const DANCE2: Pose[] = [
  p({ lUA: -100, lFA: -60, rUA: 40, rFA: 70, lTh: -20, lSh: 20, rTh: 14, rSh: -4, lean: -6, head: -8 }),
  p({ lUA: -40, lFA: -70, rUA: 100, rFA: 60, lTh: -14, lSh: 4, rTh: 20, rSh: -20, lean: 6, head: 8 }),
  p({ lUA: -120, lFA: -20, rUA: 120, rFA: 20, lTh: -28, lSh: 40, rTh: 28, rSh: -40, lift: 0 }),
  p({ lUA: -60, lFA: -110, rUA: 60, rFA: 110, lTh: -10, lSh: 0, rTh: 10, rSh: 0, lift: -18 }),
];
