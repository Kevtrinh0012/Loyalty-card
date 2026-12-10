import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../theme";

/** Calm navy backdrop with a slow forest-green glow behind the phone. */
export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const glow = interpolate(frame, [100, 160], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const gold = interpolate(frame, [320, 370], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(120% 90% at 75% 45%, ${COLORS.navy2} 0%, ${COLORS.navy} 62%)`,
      }}
    >
      <AbsoluteFill
        style={{
          opacity: glow * 0.55,
          background: `radial-gradient(38% 52% at 74% 52%, ${COLORS.forest} 0%, rgba(20,61,48,0) 70%)`,
        }}
      />
      <AbsoluteFill
        style={{
          opacity: gold * 0.22,
          background: `radial-gradient(30% 40% at 74% 46%, ${COLORS.gold} 0%, rgba(200,164,100,0) 70%)`,
        }}
      />
      {/* Hairline frame for an editorial finish */}
      <div
        style={{
          position: "absolute",
          inset: 40,
          border: "1px solid rgba(148,163,184,0.10)",
          borderRadius: 28,
        }}
      />
    </AbsoluteFill>
  );
};
