import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS, SMOOTH } from "../../theme";

type Token = { text: string; kind: "plain" | "serif" | "pill" };

/** "*word*" = gold serif italic, "[two words]" = gold pill, everything else plain. */
export function parseCaption(s: string): Token[] {
  const out: Token[] = [];
  const re = /\[([^\]]+)\]|\*([^*]+)\*|(\S+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    if (m[1]) out.push({ text: m[1], kind: "pill" });
    else if (m[2]) out.push({ text: m[2], kind: "serif" });
    else out.push({ text: m[3], kind: "plain" });
  }
  return out;
}

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Word-by-word caption that rises in, centered, sized for a phone screen. */
export const KineticCaption: React.FC<{
  text: string;
  enterAt?: number;
  size?: number;
  stagger?: number;
  align?: "center" | "left";
}> = ({ text, enterAt = 0, size = 92, stagger = 3, align = "center" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tokens = parseCaption(text);

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: align === "center" ? "center" : "flex-start",
        alignItems: "baseline",
        columnGap: size * 0.26,
        rowGap: size * 0.08,
        textAlign: align,
      }}
    >
      {tokens.map((t, i) => {
        const start = enterAt + i * stagger;
        const p = spring({ frame: frame - start, fps, config: SMOOTH, durationInFrames: 18 });
        const pill = spring({ frame: frame - start - 6, fps, config: SMOOTH, durationInFrames: 18 });
        const isSerif = t.kind === "serif";
        const isPill = t.kind === "pill";
        return (
          <span
            key={i}
            style={{
              position: "relative",
              display: "inline-block",
              whiteSpace: "nowrap",
              fontFamily: isSerif ? FONTS.serif : FONTS.sans,
              fontStyle: isSerif ? "italic" : "normal",
              fontWeight: isSerif ? 400 : 800,
              fontSize: isSerif ? size * 1.14 : size,
              lineHeight: 1.08,
              letterSpacing: isSerif ? "-0.01em" : "-0.035em",
              color: isSerif ? COLORS.gold : isPill ? (pill > 0.5 ? COLORS.navy : COLORS.text) : COLORS.text,
              padding: isPill ? `0 ${size * 0.2}px` : 0,
              opacity: interpolate(p, [0, 0.5], [0, 1], clamp),
              transform: `translateY(${interpolate(p, [0, 1], [size * 0.55, 0])}px)`,
            }}
          >
            {isPill ? (
              <span
                style={{
                  position: "absolute",
                  inset: `${size * 0.1}px 0 ${size * 0.02}px 0`,
                  borderRadius: size,
                  background: COLORS.gold,
                  transformOrigin: "left center",
                  transform: `scaleX(${pill})`,
                }}
              />
            ) : null}
            <span style={{ position: "relative" }}>{t.text}</span>
          </span>
        );
      })}
    </div>
  );
};
