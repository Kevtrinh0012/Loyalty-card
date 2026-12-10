import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS, SMOOTH } from "../theme";
import { QrPattern } from "./QrPattern";

const QR = 200;

/** Minimal countertop acrylic stand with a join QR and a sweeping scan beam. */
export const QrStand: React.FC<{
  enterAt: number;
  exitAt: number;
  scanStart: number;
  scanEnd: number;
  showCaption?: boolean;
}> = ({ enterAt, exitAt, scanStart, scanEnd, showCaption = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inP = spring({ frame: frame - enterAt, fps, config: SMOOTH, durationInFrames: 28 });
  const outP = spring({ frame: frame - exitAt, fps, config: SMOOTH, durationInFrames: 18 });

  // Beam travels top -> bottom -> top once, easing at both ends.
  const sweep = interpolate(frame, [scanStart, scanEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beamPos = (1 - Math.cos(sweep * Math.PI * 2)) / 2; // 0 -> 1 -> 0
  const beamOpacity = interpolate(frame, [scanStart, scanStart + 6, scanEnd - 6, scanEnd], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Brief confirm tint once the scan finishes.
  const ok = interpolate(frame, [scanEnd - 4, scanEnd + 6, scanEnd + 30], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        gap: 36,
        opacity: inP * (1 - outP),
        transform: `translateY(${interpolate(inP, [0, 1], [40, 0]) - outP * 30}px)`,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        {/* Upright acrylic panel */}
        <div
          style={{
            width: 270,
            padding: "22px 22px 20px",
            borderRadius: 22,
            background: "rgba(248,250,252,0.06)",
            border: "1.5px solid rgba(248,250,252,0.18)",
            boxShadow: "0 30px 60px rgba(0,0,0,0.35)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.sans,
              fontWeight: 600,
              fontSize: 15,
              letterSpacing: "0.2em",
              color: COLORS.gold,
            }}
          >
            SCAN TO JOIN
          </div>
          <div
            style={{
              position: "relative",
              padding: 12,
              background: "#fff",
              borderRadius: 14,
              overflow: "hidden",
              boxShadow: `0 0 0 ${ok * 6}px rgba(200,164,100,${ok * 0.55})`,
            }}
          >
            <QrPattern size={QR} color={COLORS.navy} />
            {/* Scan beam */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 12 + beamPos * QR - 30,
                height: 60,
                opacity: beamOpacity,
                background: `linear-gradient(180deg, rgba(200,164,100,0) 0%, rgba(200,164,100,0.35) 48%, rgba(200,164,100,0) 100%)`,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 4,
                right: 4,
                top: 12 + beamPos * QR - 1.5,
                height: 3,
                borderRadius: 2,
                opacity: beamOpacity,
                background: COLORS.gold,
                boxShadow: `0 0 18px ${COLORS.gold}`,
              }}
            />
          </div>
          <div style={{ fontFamily: FONTS.serif, fontSize: 26, color: COLORS.text }}>Matcha &amp; Crumb</div>
        </div>
        {/* Base */}
        <div
          style={{
            width: 210,
            height: 22,
            marginTop: -2,
            borderRadius: "0 0 14px 14px",
            background: "linear-gradient(180deg, rgba(248,250,252,0.22), rgba(248,250,252,0.08))",
          }}
        />
        <div
          style={{
            width: 300,
            height: 18,
            marginTop: 6,
            borderRadius: "50%",
            background: "radial-gradient(closest-side, rgba(0,0,0,0.45), rgba(0,0,0,0))",
          }}
        />
      </div>
      {showCaption ? <div style={{ fontFamily: FONTS.sans, color: COLORS.slate, fontSize: 26, lineHeight: 1.5, paddingBottom: 54, whiteSpace: "nowrap" }}>
        Customers scan the counter QR.
        <br />
        <span style={{ color: COLORS.text }}>The card saves to Apple Wallet.</span>
      </div> : null}
    </div>
  );
};
