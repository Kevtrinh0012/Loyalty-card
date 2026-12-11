import { Easing, interpolate } from "remotion";
import { COLORS } from "../../theme";

/**
 * A simple stick-figure rig. Angles are in degrees, measured from "pointing
 * straight down"; positive swings toward screen-right. Forearm (lFA/rFA) and
 * shin (lSh/rSh) angles are relative to the upper limb.
 */
export type Pose = {
  lean: number;
  head: number;
  lUA: number;
  lFA: number;
  rUA: number;
  rFA: number;
  lTh: number;
  lSh: number;
  rTh: number;
  rSh: number;
  /** Extra vertical offset (negative = up, e.g. a jump). */
  lift: number;
};

const L = { torso: 150, neck: 14, head: 30, ua: 78, fa: 74, th: 96, sh: 96 };

const rad = (d: number) => (d * Math.PI) / 180;
const step = (p: [number, number], len: number, a: number): [number, number] => [
  p[0] + len * Math.sin(rad(a)),
  p[1] + len * Math.cos(rad(a)),
];

export function lerpPose(a: Pose, b: Pose, t: number): Pose {
  const out = {} as Pose;
  (Object.keys(a) as (keyof Pose)[]).forEach((k) => {
    out[k] = a[k] + (b[k] - a[k]) * t;
  });
  return out;
}

/** Smoothly cycle through poses, `beat` frames per pose. */
export function cycle(frame: number, poses: Pose[], beat: number): Pose {
  const n = poses.length;
  const i = Math.floor(frame / beat);
  const t = Easing.inOut(Easing.cubic)((frame % beat) / beat);
  return lerpPose(poses[((i % n) + n) % n], poses[(((i + 1) % n) + n) % n], t);
}

/** Blend from pose a to pose b between two frames. */
export function blendAt(frame: number, from: number, to: number, a: Pose, b: Pose): Pose {
  const t = interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  return lerpPose(a, b, t);
}

export type HandItem = "matcha" | "phone" | "scanner" | "card" | null;

/** Iced matcha in a clear cup, drawn upright with its base at (0,0). */
export const MatchaCup: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <path d="M-22 -62 H22 L17 0 H-17 Z" fill="#8DB86B" />
    <path d="M-19.5 -30 H19.5 L17 0 H-17 Z" fill="#E6EEDB" />
    <path d="M-22 -62 H22 L17 0 H-17 Z" fill="none" stroke={COLORS.text} strokeWidth={3} strokeLinejoin="round" />
    <rect x={-25} y={-68} width={50} height={8} rx={4} fill={COLORS.text} />
    <line x1={6} y1={-68} x2={14} y2={-92} stroke={COLORS.text} strokeWidth={5} strokeLinecap="round" />
  </g>
);

const PhoneProp: React.FC = () => (
  <g>
    <rect x={-17} y={-58} width={34} height={60} rx={7} fill={COLORS.navy} stroke={COLORS.text} strokeWidth={3} />
    <rect x={-11} y={-50} width={22} height={16} rx={3} fill={COLORS.gold} />
  </g>
);

const ScannerProp: React.FC = () => (
  <g>
    <rect x={-14} y={-30} width={28} height={40} rx={6} fill={COLORS.navy} stroke={COLORS.text} strokeWidth={3} />
    <rect x={-9} y={-24} width={18} height={10} rx={2} fill="#10B981" />
  </g>
);

const CardProp: React.FC = () => (
  <g transform="rotate(-12)">
    <rect x={-34} y={-44} width={68} height={42} rx={5} fill={COLORS.paper} stroke={COLORS.text} strokeWidth={2} />
    {[0, 1, 2, 3, 4].map((i) => (
      <circle key={i} cx={-24 + i * 12} cy={-16} r={4} fill="none" stroke={COLORS.paperInk} strokeWidth={1.5} />
    ))}
  </g>
);

const Item: React.FC<{ kind: HandItem; at: [number, number] }> = ({ kind, at }) => {
  if (!kind) return null;
  return (
    <g transform={`translate(${at[0]} ${at[1] + 6})`}>
      {kind === "matcha" ? <MatchaCup /> : null}
      {kind === "phone" ? <PhoneProp /> : null}
      {kind === "scanner" ? <ScannerProp /> : null}
      {kind === "card" ? <CardProp /> : null}
    </g>
  );
};

export type FigureJoints = { hip: [number, number]; lHand: [number, number]; rHand: [number, number]; head: [number, number] };

/** Compute joints with feet resting on the ground line. */
export function solve(pose: Pose, x: number, ground: number) {
  const hip0: [number, number] = [0, 0];
  const lKnee = step(hip0, L.th, pose.lTh);
  const lFoot = step(lKnee, L.sh, pose.lTh + pose.lSh);
  const rKnee = step(hip0, L.th, pose.rTh);
  const rFoot = step(rKnee, L.sh, pose.rTh + pose.rSh);
  const drop = Math.max(lFoot[1], rFoot[1]);
  const o: [number, number] = [x, ground - drop + pose.lift];
  const add = (p: [number, number]): [number, number] => [p[0] + o[0], p[1] + o[1]];

  const hip = add(hip0);
  const torsoA = 180 - pose.lean;
  const shoulder = step(hip, L.torso - 14, torsoA);
  const neck = step(hip, L.torso, torsoA);
  const head = step(neck, L.neck + L.head, torsoA + pose.head);
  const lElbow = step(shoulder, L.ua, pose.lUA - pose.lean);
  const lHand = step(lElbow, L.fa, pose.lUA - pose.lean + pose.lFA);
  const rElbow = step(shoulder, L.ua, pose.rUA - pose.lean);
  const rHand = step(rElbow, L.fa, pose.rUA - pose.lean + pose.rFA);
  return {
    hip,
    neck,
    head,
    shoulder,
    lElbow,
    lHand,
    rElbow,
    rHand,
    lKnee: add(lKnee),
    lFoot: add(lFoot),
    rKnee: add(rKnee),
    rFoot: add(rFoot),
  };
}

/** Draws the figure (in an <svg>), feet on `ground`, centered at `x`. */
export const StickFigure: React.FC<{
  pose: Pose;
  x: number;
  ground: number;
  scale?: number;
  left?: HandItem;
  right?: HandItem;
  color?: string;
  opacity?: number;
}> = ({ pose, x, ground, scale = 1, left = null, right = null, color = COLORS.text, opacity = 1 }) => {
  // Solve in local units, then scale about the foot point.
  const j = solve(pose, 0, 0);
  const line = (a: [number, number], b: [number, number], k: string) => (
    <line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />
  );
  return (
    <g transform={`translate(${x} ${ground}) scale(${scale})`} opacity={opacity}>
      <g stroke={color} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" fill="none" style={{ filter: "drop-shadow(0 0 10px rgba(248,250,252,0.28))" }}>
        {line(j.hip, j.lKnee, "a")}
        {line(j.lKnee, j.lFoot, "b")}
        {line(j.hip, j.rKnee, "c")}
        {line(j.rKnee, j.rFoot, "d")}
        {line(j.hip, j.neck, "e")}
        {line(j.shoulder, j.lElbow, "f")}
        {line(j.lElbow, j.lHand, "g")}
        {line(j.shoulder, j.rElbow, "h")}
        {line(j.rElbow, j.rHand, "i")}
        <circle cx={j.head[0]} cy={j.head[1]} r={L.head} fill={color} stroke="none" />
      </g>
      <Item kind={left} at={j.lHand} />
      <Item kind={right} at={j.rHand} />
    </g>
  );
};

/** Joint positions in screen space (for aiming beams, etc). */
export function screenJoints(pose: Pose, x: number, ground: number, scale = 1) {
  const j = solve(pose, 0, 0);
  const s = (p: [number, number]): [number, number] => [x + p[0] * scale, ground + p[1] * scale];
  return { lHand: s(j.lHand), rHand: s(j.rHand), head: s(j.head), hip: s(j.hip) };
}
