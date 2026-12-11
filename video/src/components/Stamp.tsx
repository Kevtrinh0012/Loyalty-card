import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, STAMP } from "../theme";

/** One circular stamp slot. Fills with a smooth spring at `fillAt`. */
export const Stamp: React.FC<{ fillAt: number; size: number; glow?: boolean }> = ({ fillAt, size, glow }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - fillAt, fps, config: STAMP, durationInFrames: 22 });
  const ring = interpolate(frame, [fillAt, fillAt + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const glowP = glow
    ? interpolate(frame, [fillAt, fillAt + 10, fillAt + 40], [0, 1, 0.6], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        borderRadius: size / 2,
        border: "2px solid rgba(248,250,252,0.22)",
        boxShadow: glow ? `0 0 ${28 * glowP}px ${10 * glowP}px rgba(200,164,100,${0.7 * glowP})` : undefined,
      }}
    >
      {/* Soft ripple ring as the stamp lands */}
      <div
        style={{
          position: "absolute",
          inset: -2,
          borderRadius: size,
          border: `2px solid ${COLORS.gold}`,
          opacity: (1 - ring) * (frame >= fillAt ? 0.8 : 0),
          transform: `scale(${1 + ring * 0.45})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: -2,
          borderRadius: size,
          background: `radial-gradient(circle at 35% 30%, ${COLORS.goldSoft}, ${COLORS.gold} 70%)`,
          transform: `scale(${p})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width={size * 0.46} height={size * 0.46} viewBox="0 0 24 24" style={{ opacity: interpolate(p, [0.5, 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          <path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke={COLORS.navy} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
};
