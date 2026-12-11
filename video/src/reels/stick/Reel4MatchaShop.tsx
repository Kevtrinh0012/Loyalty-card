import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../../theme";
import { PhoneFrame } from "../../components/PhoneFrame";
import { QrPattern } from "../../components/QrPattern";
import { AddToWalletSheet } from "../art/AddToWalletSheet";
import { BrandEnd } from "../art/BrandEnd";
import { PhoneWithCallout } from "../art/PhoneWithCallout";
import { StaffScanner } from "../art/StaffScanner";
import { BeatLayer } from "../shared/BeatLayer";
import { fadeUp, ramp, rise } from "../shared/motion";
import { ReelShell, VisualSlot, type ReelProps } from "../shared/ReelShell";
import { beatFrames, SAFE } from "../shared/reelTheme";
import { OwnerStats } from "./OwnerStats";
import { DANCE, DANCE2 } from "./poses";
import { cycle, screenJoints, StickFigure, type HandItem } from "./rig";
import { REEL4 } from "./script";
import { WordBuild } from "./WordBuild";

const G = 1400; // ground line
const BEAT = 13; // frames per dance pose (~138 bpm feel)

/** A dancer that never stops: picks a routine and an offset so crowds aren't in sync. */
const Dancer: React.FC<{
  x: number;
  scale?: number;
  left?: HandItem;
  right?: HandItem;
  routine?: 1 | 2;
  offset?: number;
  opacity?: number;
}> = ({ x, scale = 1.3, left = null, right = null, routine = 1, offset = 0, opacity = 1 }) => {
  const frame = useCurrentFrame();
  const pose = cycle(frame + offset, routine === 1 ? DANCE : DANCE2, BEAT);
  return <StickFigure pose={pose} x={x} ground={G} scale={scale} left={left} right={right} opacity={opacity} />;
};

const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <line x1={0} x2={1080} y1={G + 4} y2={G + 4} stroke="rgba(248,250,252,0.45)" strokeWidth={3} />
      {children}
    </svg>
  </AbsoluteFill>
);

/** Slow gold rings behind the hook dancer. */
const Rings: React.FC<{ cx: number; cy: number }> = ({ cx, cy }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {[0, 1, 2].map((i) => {
        const t = ((frame + i * 20) % 60) / 60;
        return <circle key={i} cx={cx} cy={cy} r={160 + t * 260} fill="none" stroke={COLORS.gold} strokeWidth={3} opacity={0.35 * (1 - t)} />;
      })}
    </g>
  );
};

// ---------- Beats ----------

const Hook: React.FC = () => (
  <Stage>
    <Rings cx={540} cy={G - 260} />
    <Dancer x={540} scale={1.7} left="matcha" right="matcha" />
  </Stage>
);

const PaperGone: React.FC = () => {
  const frame = useCurrentFrame();
  const release = 18;
  const pose = cycle(frame, DANCE2, BEAT);
  const hand = screenJoints(cycle(release, DANCE2, BEAT), 540, G, 1.45).rHand;
  const t = Math.max(0, frame - release);
  const cx = hand[0] + t * 9;
  const cy = hand[1] - t * 16 + t * t * 0.55;
  return (
    <Stage>
      <StickFigure pose={pose} x={540} ground={G} scale={1.45} left="matcha" right={frame < release ? "card" : null} />
      {frame >= release ? (
        <g transform={`translate(${cx} ${cy}) rotate(${t * 9}) scale(1.6)`} opacity={interpolate(t, [20, 40], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <rect x={-34} y={-22} width={68} height={42} rx={5} fill={COLORS.paper} />
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={-24 + i * 12} cy={4} r={4} fill="none" stroke={COLORS.paperInk} strokeWidth={1.5} />
          ))}
        </g>
      ) : null}
    </Stage>
  );
};

const Counter: React.FC<{ x1: number; x2: number; top: number }> = ({ x1, x2, top }) => (
  <g>
    <rect x={x1} y={top} width={x2 - x1} height={G + 4 - top} fill={COLORS.navy2} stroke={COLORS.text} strokeWidth={5} rx={6} />
    <line x1={x1 - 14} x2={x2 + 14} y1={top} y2={top} stroke={COLORS.text} strokeWidth={8} strokeLinecap="round" />
  </g>
);

const ScanQr: React.FC = () => {
  const frame = useCurrentFrame();
  const walk = ramp(frame, 0, 26);
  const x = interpolate(walk, [0, 1], [-60, 300]);
  const pose = cycle(frame, DANCE, BEAT);
  const phone = screenJoints(pose, x, G, 1.3).rHand;
  const qr = { x: 760, y: G - 470, s: 150 };
  const beamOn = frame >= 34 && frame < 80;
  const flash = interpolate(frame, [70, 78, 98], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Stage>
      <Counter x1={600} x2={1000} top={G - 250} />
      {/* QR stand on the counter */}
      <rect x={qr.x - 20} y={qr.y - 20} width={qr.s + 40} height={qr.s + 70} rx={16} fill="rgba(248,250,252,0.08)" stroke={COLORS.text} strokeWidth={4} />
      <svg x={qr.x} y={qr.y} width={qr.s} height={qr.s}>
        <QrPattern size={qr.s} color={COLORS.navy} />
      </svg>
      <rect x={qr.x - 6} y={qr.y - 6} width={qr.s + 12} height={qr.s + 12} rx={8} fill="none" stroke={COLORS.gold} strokeWidth={6} opacity={flash} />
      <rect x={qr.x + 40} y={qr.y + qr.s + 50} width={70} height={30} fill={COLORS.text} opacity={0.7} />
      {beamOn ? (
        <line
          x1={phone[0]}
          y1={phone[1] - 30}
          x2={qr.x + qr.s / 2}
          y2={qr.y + qr.s / 2}
          stroke={COLORS.gold}
          strokeWidth={5}
          strokeDasharray="14 12"
          strokeDashoffset={-frame * 4}
          opacity={0.9}
        />
      ) : null}
      <StickFigure pose={pose} x={x} ground={G} scale={1.3} right="phone" left="matcha" />
    </Stage>
  );
};

const SaveToWallet: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = rise(frame, fps, 0, 22);
  return (
    <>
      <Stage>
        <Dancer x={170} scale={0.9} left="matcha" right="phone" routine={2} />
      </Stage>
      <VisualSlot top={640}>
        <div style={{ transform: `translate(110px, ${interpolate(p, [0, 1], [700, 0])}px) scale(0.92)`, transformOrigin: "top center" }}>
          <PhoneFrame>
            <AddToWalletSheet sheetAt={8} tapAt={48} member="Jess R." />
          </PhoneFrame>
        </div>
      </VisualSlot>
    </>
  );
};

const BaristaScan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cut = 54;
  const cust = cycle(frame, DANCE, BEAT);
  const bar = cycle(frame + 6, DANCE2, BEAT);
  const ph = screenJoints(cust, 260, G, 1.25).rHand;
  const sc = screenJoints(bar, 760, G - 40, 1.25).lHand;
  const zap = interpolate(frame, [22, 26, 40], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const panel = rise(frame, fps, cut, 20);
  return (
    <>
      <div style={{ opacity: 1 - ramp(frame, cut - 6, cut + 4) }}>
        <Stage>
          <StickFigure pose={bar} x={760} ground={G - 40} scale={1.25} left="scanner" right="matcha" />
          <Counter x1={560} x2={1010} top={G - 230} />
          <StickFigure pose={cust} x={260} ground={G} scale={1.25} right="phone" />
          <line x1={sc[0]} y1={sc[1] - 12} x2={ph[0]} y2={ph[1] - 30} stroke="#10B981" strokeWidth={6} opacity={zap} />
          <circle cx={ph[0]} cy={ph[1] - 30} r={30 + zap * 40} fill="none" stroke="#10B981" strokeWidth={5} opacity={zap} />
        </Stage>
      </div>
      {frame >= cut - 4 ? (
        <VisualSlot top={660}>
          <div style={{ ...fadeUp(panel, 80), transform: `${fadeUp(panel, 80).transform} scale(0.96)` }}>
            <StaffScanner scanAt={cut + 8} doneAt={cut + 32} before={6} customer="Jess R. · iced matcha" />
          </div>
        </VisualSlot>
      ) : null}
    </>
  );
};

const LockReward: React.FC = () => (
  <>
    <PhoneWithCallout time="8:14" date="Friday, December 11" notifyAt={14} body="Free matcha unlocked! Show at checkout." />
    <Stage>
      <Dancer x={150} scale={0.8} left="matcha" right="matcha" routine={1} />
    </Stage>
  </>
);

const Regulars: React.FC = () => (
  <VisualSlot top={660}>
    <OwnerStats />
  </VisualSlot>
);

const Crowd: React.FC = () => {
  const frame = useCurrentFrame();
  const walkers = [
    { from: -120, to: 110, r: 2 as const, o: 3 },
    { from: -260, to: 290, r: 1 as const, o: 9 },
    { from: 1200, to: 790, r: 2 as const, o: 5 },
    { from: 1340, to: 970, r: 1 as const, o: 11 },
  ];
  return (
    <Stage>
      {walkers.map((w, i) => {
        const x = interpolate(frame, [0, 30], [w.from, w.to], { extrapolateRight: "clamp" });
        return <Dancer key={i} x={x} scale={0.8} routine={w.r} offset={w.o} left={i % 2 ? "matcha" : null} right={i % 2 ? null : "matcha"} />;
      })}
      <Rings cx={540} cy={G - 230} />
      <Dancer x={540} scale={1.25} left="matcha" right="matcha" />
    </Stage>
  );
};

const Outro: React.FC = () => (
  <>
    <div style={{ position: "absolute", top: 560, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <BrandEnd at={4} line="Loyalty cards for cafes." />
    </div>
    <Stage>
      <Dancer x={330} scale={0.95} routine={2} right="matcha" offset={4} />
      <Dancer x={540} scale={1.1} left="matcha" right="matcha" />
      <Dancer x={750} scale={0.95} routine={2} left="matcha" offset={8} />
    </Stage>
  </>
);

const VISUALS = [Hook, PaperGone, ScanQr, SaveToWallet, BaristaScan, LockReward, Regulars, Crowd, Outro];

/** Caption for a beat, near the top of the safe area. */
const Caption: React.FC<{ text: string; durationInFrames: number }> = ({ text, durationInFrames }) => (
  <div style={{ position: "absolute", top: SAFE.top + 80, left: SAFE.left, right: SAFE.left }}>
    <WordBuild text={text} durationInFrames={durationInFrames} />
  </div>
);

export const Reel4MatchaShop: React.FC<ReelProps> = (props) => (
  <ReelShell {...props} tag="TAPWELL · FOR CAFES" glow={COLORS.forest}>
    {REEL4.map((beat, i) => {
      const V = VISUALS[i];
      const last = i === REEL4.length - 1;
      return (
        <BeatLayer key={i} beat={beat} hold={last} exitFrames={5}>
          <V />
          {beat.caption ? <Caption text={beat.caption} durationInFrames={beatFrames(beat).durationInFrames} /> : null}
        </BeatLayer>
      );
    })}
    <div style={{ display: "none", fontFamily: FONTS.sans }} />
  </ReelShell>
);
