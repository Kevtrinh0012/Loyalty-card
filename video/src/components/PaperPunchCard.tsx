import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS, SMOOTH } from "../theme";

/** Flat vector paper punch card that arrives, then slides out and fades away. */
export const PaperPunchCard: React.FC<{ enterAt: number; exitAt: number }> = ({ enterAt, exitAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inP = spring({ frame: frame - enterAt, fps, config: SMOOTH, durationInFrames: 30 });
  const outP = spring({ frame: frame - exitAt, fps, config: SMOOTH, durationInFrames: 34 });

  // A barely perceptible drift while it sits, so the frame never feels frozen.
  const drift = interpolate(frame, [enterAt, exitAt], [0, -10], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const x = interpolate(outP, [0, 1], [0, 260]);
  const y = interpolate(inP, [0, 1], [60, 0]) + drift + interpolate(outP, [0, 1], [0, 70]);
  const rot = interpolate(inP, [0, 1], [-2, -5]) + interpolate(outP, [0, 1], [0, 9]);
  const opacity = interpolate(inP, [0, 1], [0, 1]) * interpolate(outP, [0, 0.75], [1, 0], {
    extrapolateRight: "clamp",
  });

  const punched = 4;

  return (
    <div
      style={{
        width: 640,
        height: 370,
        borderRadius: 20,
        background: COLORS.paper,
        boxShadow: "0 40px 80px rgba(0,0,0,0.35), 0 2px 0 rgba(255,255,255,0.4) inset",
        transform: `translate(${x}px, ${y}px) rotate(${rot}deg)`,
        opacity,
        padding: 34,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        fontFamily: FONTS.sans,
        color: COLORS.paperInk,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 14,
          borderRadius: 12,
          border: `2px dashed rgba(59,51,38,0.22)`,
        }}
      />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div style={{ fontFamily: FONTS.serif, fontSize: 46, lineHeight: 1 }}>Matcha &amp; Crumb</div>
          <div style={{ fontSize: 18, letterSpacing: "0.16em", marginTop: 10, opacity: 0.6, fontWeight: 600 }}>
            BUY 10 DRINKS · 11TH IS FREE
          </div>
        </div>
        <div
          style={{
            fontSize: 16,
            fontWeight: 600,
            letterSpacing: "0.12em",
            opacity: 0.45,
            border: "1.5px solid rgba(59,51,38,0.4)",
            borderRadius: 8,
            padding: "6px 10px",
          }}
        >
          No. 0417
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 72px)", gap: "18px 34px" }}>
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            style={{
              width: 72,
              height: 72,
              borderRadius: 36,
              border: "2.5px solid rgba(59,51,38,0.35)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {i < punched ? (
              // A punched hole shows the navy background through the paper.
              <div style={{ width: 40, height: 40, borderRadius: 20, background: COLORS.navy, opacity: 0.92 }} />
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
};
