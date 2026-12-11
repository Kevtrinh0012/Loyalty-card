import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS, SMOOTH } from "../theme";

/** iOS-style banner that slides down from the top of the screen. */
export const Notification: React.FC<{
  at: number;
  title?: string;
  body?: string;
  top?: number;
  /** Rise up from below (lock screen) instead of dropping from the top. */
  fromBelow?: boolean;
}> = ({
  at,
  title = "Matcha & Crumb",
  body = "Free drink unlocked! Show at checkout.",
  top = 58,
  fromBelow = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - at, fps, config: SMOOTH, durationInFrames: 24 });
  if (frame < at) return null;

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 14,
        right: 14,
        zIndex: 10,
        transform: `translateY(${interpolate(p, [0, 1], [fromBelow ? 90 : -140, 0])}px) scale(${interpolate(p, [0, 1], [0.96, 1])})`,
        opacity: interpolate(p, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
        padding: "14px 16px",
        borderRadius: 24,
        background: "rgba(36,40,50,0.98)",
        boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
        border: "1px solid rgba(255,255,255,0.08)",
        display: "flex",
        gap: 12,
        alignItems: "center",
        fontFamily: FONTS.sans,
      }}
    >
      <div
        style={{
          flex: "0 0 auto",
          width: 42,
          height: 42,
          borderRadius: 10,
          background: COLORS.forest,
          border: `1.5px solid ${COLORS.gold}`,
          color: COLORS.gold,
          fontFamily: FONTS.serif,
          fontSize: 24,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        M
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <div style={{ color: COLORS.text, fontWeight: 700, fontSize: 15 }}>{title}</div>
          <div style={{ color: COLORS.slate, fontSize: 12 }}>now</div>
        </div>
        <div style={{ color: "rgba(248,250,252,0.88)", fontSize: 14.5, lineHeight: 1.3, marginTop: 2 }}>
          {body}
        </div>
      </div>
    </div>
  );
};
