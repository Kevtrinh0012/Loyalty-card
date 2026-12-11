import { interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONTS } from "../theme";

/** Small label above a headline, e.g. "01 — THE PROBLEM". */
export const Eyebrow: React.FC<{ index: string; label: string; enterAt: number; exitAt?: number }> = ({
  index,
  label,
  enterAt,
  exitAt,
}) => {
  const frame = useCurrentFrame();
  const inP = interpolate(frame, [enterAt, enterAt + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const outP =
    exitAt === undefined
      ? 0
      : interpolate(frame, [exitAt, exitAt + 12], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        fontFamily: FONTS.sans,
        fontWeight: 600,
        fontSize: 22,
        letterSpacing: "0.18em",
        color: COLORS.slate,
        opacity: inP * (1 - outP),
        transform: `translateY(${(1 - inP) * 12}px)`,
        marginBottom: 34,
      }}
    >
      <span style={{ color: COLORS.gold }}>{index}</span>
      <span style={{ width: 40 * inP, height: 2, background: COLORS.gold, opacity: 0.6 }} />
      <span>{label}</span>
    </div>
  );
};
