import { interpolate, spring } from "remotion";
import { SMOOTH } from "../../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 0 -> 1 smooth spring starting at `at`. */
export const rise = (frame: number, fps: number, at: number, dur = 24) =>
  spring({ frame: frame - at, fps, config: SMOOTH, durationInFrames: dur });

/** Linear 0 -> 1 between two frames, clamped. */
export const ramp = (frame: number, a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);

/** Common "fade up into place" style. */
export const fadeUp = (p: number, dist = 40): React.CSSProperties => ({
  opacity: interpolate(p, [0, 0.6], [0, 1], clamp),
  transform: `translateY(${(1 - p) * dist}px)`,
});
