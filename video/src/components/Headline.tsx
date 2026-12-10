import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS, SMOOTH } from "../theme";

export type HeadlineLine = {
  text: string;
  /** "pill" = gold highlight pill behind the words, "serif" = editorial italic. */
  variant?: "plain" | "pill" | "serif";
};

type Props = {
  lines: HeadlineLine[];
  enterAt: number;
  exitAt?: number;
  fontSize?: number;
  /** Frames between each line's entrance. */
  stagger?: number;
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const Headline: React.FC<Props> = ({
  lines,
  enterAt,
  exitAt,
  fontSize = 108,
  stagger = 5,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const exit =
    exitAt === undefined
      ? 0
      : spring({ frame: frame - exitAt, fps, config: SMOOTH, durationInFrames: 18 });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: fontSize * 0.08,
        opacity: 1 - exit,
        transform: `translateY(${interpolate(exit, [0, 1], [0, -36])}px)`,
      }}
    >
      {lines.map((line, i) => {
        const start = enterAt + i * stagger;
        const p = spring({ frame: frame - start, fps, config: SMOOTH, durationInFrames: 26 });
        const y = interpolate(p, [0, 1], [fontSize * 0.9, 0], clamp);
        const isPill = line.variant === "pill";
        const isSerif = line.variant === "serif";

        // Gold pill grows from the left just after its words arrive.
        const pill = spring({
          frame: frame - (start + 8),
          fps,
          config: SMOOTH,
          durationInFrames: 22,
        });
        const pillColor = interpolate(pill, [0.35, 0.75], [0, 1], clamp);

        return (
          <div
            key={line.text + i}
            style={{
              // Mask so each line rises out of its own baseline.
              overflow: "hidden",
              paddingBottom: fontSize * 0.06,
              marginBottom: -fontSize * 0.06,
              // Room on the left so the gold pill can extend past the text edge.
              paddingLeft: fontSize * 0.3,
              marginLeft: -fontSize * 0.3,
              paddingRight: fontSize * 0.1,
            }}
          >
            <div
              style={{
                position: "relative",
                transform: `translateY(${y}px)`,
                opacity: interpolate(p, [0, 0.4], [0, 1], clamp),
                padding: isPill ? `0 ${fontSize * 0.2}px` : 0,
                marginLeft: isPill ? -fontSize * 0.2 : 0,
              }}
            >
              {isPill ? (
                <div
                  style={{
                    position: "absolute",
                    inset: `${fontSize * 0.1}px 0 ${fontSize * 0.04}px 0`,
                    borderRadius: fontSize,
                    background: COLORS.gold,
                    transformOrigin: "left center",
                    transform: `scaleX(${pill})`,
                  }}
                />
              ) : null}
              <span
                style={{
                  position: "relative",
                  display: "block",
                  fontFamily: isSerif ? FONTS.serif : FONTS.sans,
                  fontStyle: isSerif ? "italic" : "normal",
                  fontWeight: isSerif ? 400 : 800,
                  fontSize: isSerif ? fontSize * 1.12 : fontSize,
                  lineHeight: 1.04,
                  letterSpacing: isSerif ? "-0.01em" : "-0.035em",
                  whiteSpace: "nowrap",
                  color: isSerif
                    ? COLORS.gold
                    : isPill
                      ? mix(COLORS.text, COLORS.navy, pillColor)
                      : COLORS.text,
                }}
              >
                {line.text}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** Blend two hex colors, t from 0 (a) to 1 (b). */
function mix(a: string, b: string, t: number): string {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  const c = pa.map((v, i) => Math.round(v + (pb[i] - v) * t));
  return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
}
