import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS, SMOOTH } from "../theme";

/** Tapwell mark + wordmark + one-line descriptor. */
export const BrandLockup: React.FC<{ enterAt: number }> = ({ enterAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - enterAt, fps, config: SMOOTH, durationInFrames: 30 });
  const line = spring({ frame: frame - enterAt - 8, fps, config: SMOOTH, durationInFrames: 30 });

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 22,
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [24, 0])}px)`,
      }}
    >
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: 18,
          background: COLORS.gold,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Stamp mark: a filled slot with a check */}
        <svg width={40} height={40} viewBox="0 0 40 40">
          <circle cx={20} cy={20} r={15} fill="none" stroke={COLORS.navy} strokeWidth={3} />
          <path d="M13 20.5l4.6 4.6L27.5 15" fill="none" stroke={COLORS.navy} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div style={{ fontFamily: FONTS.sans, fontWeight: 700, fontSize: 52, letterSpacing: "-0.03em", color: COLORS.text }}>
        Tapwell
      </div>
      <div style={{ width: 2, height: 44 * line, background: "rgba(148,163,184,0.4)", margin: "0 6px" }} />
      <div
        style={{
          fontFamily: FONTS.serif,
          fontStyle: "italic",
          fontSize: 34,
          color: COLORS.slate,
          opacity: line,
          transform: `translateX(${interpolate(line, [0, 1], [-12, 0])}px)`,
        }}
      >
        Digital stamp cards for local shops.
      </div>
    </div>
  );
};
