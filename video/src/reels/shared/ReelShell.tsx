import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame } from "remotion";
import { COLORS, FONTS } from "../../theme";
import { SAFE } from "./reelTheme";

export type ReelProps = {
  /** File name inside video/public, e.g. "reel1.mp3". Leave null for a silent render. */
  voiceover: string | null;
  /** Draw the Instagram-safe box (for checking layouts in Studio). */
  showSafeArea: boolean;
};

export const defaultReelProps: ReelProps = { voiceover: null, showSafeArea: false };

/** Shared 9:16 backdrop, brand tag, optional voiceover, optional safe-area guide. */
export const ReelShell: React.FC<
  ReelProps & { children: React.ReactNode; tag: string; glow?: string }
> = ({ voiceover, showSafeArea, children, tag, glow = COLORS.forest }) => {
  const frame = useCurrentFrame();
  const tagIn = interpolate(frame, [4, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(90% 60% at 50% 62%, ${COLORS.navy2} 0%, ${COLORS.navy} 70%)`,
        fontFamily: FONTS.sans,
      }}
    >
      <AbsoluteFill
        style={{
          opacity: 0.5,
          background: `radial-gradient(60% 38% at 50% 66%, ${glow} 0%, rgba(0,0,0,0) 70%)`,
        }}
      />
      {voiceover ? <Audio src={staticFile(voiceover)} /> : null}

      {/* Brand tag, just under Instagram's top bar */}
      <div
        style={{
          position: "absolute",
          top: SAFE.top - 4,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          opacity: tagIn,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 20px",
            borderRadius: 40,
            border: "1.5px solid rgba(148,163,184,0.25)",
            color: COLORS.slate,
            fontWeight: 600,
            fontSize: 22,
            letterSpacing: "0.16em",
          }}
        >
          <span style={{ width: 10, height: 10, borderRadius: 5, background: COLORS.gold }} />
          {tag}
        </div>
      </div>

      {children}

      {showSafeArea ? (
        <div
          style={{
            position: "absolute",
            top: SAFE.top,
            bottom: SAFE.bottom,
            left: SAFE.left,
            right: SAFE.right,
            border: "3px dashed rgba(255,80,80,0.8)",
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

/** Caption slot: centered in the upper part of the safe area. */
export const CaptionSlot: React.FC<{ children: React.ReactNode; top?: number }> = ({ children, top = 360 }) => (
  <div style={{ position: "absolute", top, left: SAFE.left, right: SAFE.left, display: "flex", justifyContent: "center" }}>
    <div style={{ width: "100%" }}>{children}</div>
  </div>
);

/** Visual slot: below the caption, above Instagram's bottom UI. */
export const VisualSlot: React.FC<{ children: React.ReactNode; top?: number; bottom?: number }> = ({
  children,
  top = 680,
  bottom = SAFE.bottom - 20,
}) => (
  <div
    style={{
      position: "absolute",
      top,
      bottom,
      left: 0,
      right: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    {children}
  </div>
);
