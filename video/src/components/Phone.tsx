import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS, SMOOTH } from "../theme";
import { Notification } from "./Notification";
import { WalletPass } from "./WalletPass";

export const PHONE = { width: 400, height: 830 };

/** Slim dark-bezel phone showing the Wallet pass. Slides in from the right. */
export const Phone: React.FC<{ enterAt: number; stampTimes: number[]; notifyAt: number }> = ({
  enterAt,
  stampTimes,
  notifyAt,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - enterAt, fps, config: SMOOTH, durationInFrames: 34 });
  // When the banner arrives, the Wallet content eases down to make room.
  const shift = spring({ frame: frame - notifyAt, fps, config: SMOOTH, durationInFrames: 24 });
  if (frame < enterAt) return null;

  const bezel = 12;

  return (
    <div
      style={{
        width: PHONE.width,
        height: PHONE.height,
        borderRadius: 66,
        background: "#05070D",
        padding: bezel,
        boxShadow:
          "0 0 0 2px #2A3142, 0 60px 120px rgba(0,0,0,0.55), inset 0 0 0 1px rgba(255,255,255,0.06)",
        transform: `translateX(${interpolate(p, [0, 1], [520, 0])}px)`,
        opacity: interpolate(p, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius: 54,
          overflow: "hidden",
          background: "linear-gradient(180deg, #0E1424 0%, #080C17 100%)",
          fontFamily: FONTS.sans,
        }}
      >
        {/* Status bar */}
        <div
          style={{
            height: 54,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "8px 30px 0 34px",
            color: COLORS.text,
            fontWeight: 600,
            fontSize: 16,
          }}
        >
          <span>9:41</span>
          <span style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <span style={{ display: "flex", gap: 2, alignItems: "flex-end" }}>
              {[5, 8, 11, 14].map((h) => (
                <span key={h} style={{ width: 3.5, height: h, background: COLORS.text, borderRadius: 1 }} />
              ))}
            </span>
            <span style={{ width: 26, height: 12, border: `1.5px solid ${COLORS.text}`, borderRadius: 4, padding: 1.5, marginLeft: 4 }}>
              <span style={{ display: "block", width: "78%", height: "100%", background: COLORS.text, borderRadius: 1.5 }} />
            </span>
          </span>
        </div>
        {/* Dynamic island */}
        <div
          style={{
            position: "absolute",
            top: 12,
            left: "50%",
            width: 112,
            height: 32,
            marginLeft: -56,
            borderRadius: 16,
            background: "#000",
          }}
        />

        <div style={{ transform: `translateY(${shift * 84}px)` }}>
        {/* Wallet header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "10px 22px 14px",
            color: COLORS.slate,
            fontSize: 15,
          }}
        >
          <span style={{ color: COLORS.text, fontWeight: 700, fontSize: 26 }}>Wallet</span>
          <span style={{ fontWeight: 500 }}>Done</span>
        </div>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <WalletPass stampTimes={stampTimes} />
        </div>
        </div>

        <Notification at={notifyAt} />

        {/* Home indicator */}
        <div
          style={{
            position: "absolute",
            bottom: 10,
            left: "50%",
            width: 130,
            height: 5,
            marginLeft: -65,
            borderRadius: 3,
            background: "rgba(248,250,252,0.6)",
          }}
        />
      </div>
    </div>
  );
};
