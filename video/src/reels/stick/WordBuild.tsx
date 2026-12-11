import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../../theme";
import { parseCaption } from "../shared/KineticCaption";

/** TikTok-style caption: words pop in one at a time, spread across the line's time. */
export const WordBuild: React.FC<{ text: string; durationInFrames: number; size?: number }> = ({
  text,
  durationInFrames,
  size = 84,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // Split pill/serif groups into single words but remember which are gold.
  const words = parseCaption(text).flatMap((t) =>
    t.text.split(" ").map((w) => ({ w, gold: t.kind !== "plain" })),
  );
  const span = durationInFrames * 0.72;
  const per = Math.max(3, span / Math.max(1, words.length));

  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: size * 0.28, rowGap: 4 }}>
      {words.map(({ w, gold }, i) => {
        const at = Math.round(i * per);
        if (frame < at) return null;
        const p = spring({ frame: frame - at, fps, config: { damping: 14, mass: 0.5, stiffness: 180 } });
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              fontFamily: FONTS.sans,
              fontWeight: 800,
              fontSize: size,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              color: gold ? COLORS.gold : COLORS.text,
              textShadow: gold ? "0 0 24px rgba(200,164,100,0.45)" : "0 4px 18px rgba(0,0,0,0.5)",
              transform: `scale(${interpolate(p, [0, 1], [1.35, 1])})`,
              opacity: interpolate(p, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};
