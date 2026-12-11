import { interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONTS } from "../theme";
import { QrPattern } from "./QrPattern";
import { Stamp } from "./Stamp";

/** Apple Wallet-style loyalty pass for the generic shop "Matcha & Crumb". */
export const WalletPass: React.FC<{ stampTimes: number[]; member?: string }> = ({
  stampTimes,
  member = "Maya C.",
}) => {
  const frame = useCurrentFrame();
  const filled = stampTimes.filter((t) => frame >= t).length;
  const total = stampTimes.length;
  const lastAt = stampTimes[total - 1];
  const complete = interpolate(frame, [lastAt, lastAt + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Gentle count "tick" each time a stamp lands.
  const lastFill = [...stampTimes].reverse().find((t) => frame >= t);
  const tick = lastFill === undefined ? 0 : interpolate(frame - lastFill, [0, 4, 12], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const label: React.CSSProperties = {
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: "0.14em",
    color: "rgba(248,250,252,0.6)",
  };

  return (
    <div
      style={{
        width: 352,
        borderRadius: 20,
        padding: "20px 20px 22px",
        background: `linear-gradient(170deg, ${COLORS.forestLight} 0%, ${COLORS.forest} 60%)`,
        boxShadow: `0 20px 40px rgba(0,0,0,0.45), 0 0 0 ${1.5 + complete}px rgba(200,164,100,${0.15 + complete * 0.6})`,
        fontFamily: FONTS.sans,
        color: COLORS.text,
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: 15,
              background: COLORS.gold,
              color: COLORS.navy,
              fontFamily: FONTS.serif,
              fontSize: 18,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            M
          </div>
          <div style={{ fontWeight: 700, fontSize: 14, letterSpacing: "0.12em" }}>MATCHA &amp; CRUMB</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={label}>STAMPS</div>
          <div
            style={{
              fontWeight: 700,
              fontSize: 22,
              fontVariantNumeric: "tabular-nums",
              color: complete > 0.5 ? COLORS.gold : COLORS.text,
              transform: `scale(${1 + tick * 0.12})`,
              transformOrigin: "right center",
            }}
          >
            {filled}/{total}
          </div>
        </div>
      </div>

      {/* Primary field */}
      <div style={{ marginTop: 22 }}>
        <div style={label}>REWARD CARD</div>
        <div style={{ fontFamily: FONTS.serif, fontSize: 38, lineHeight: 1.1, marginTop: 4 }}>10 Stamp Reward</div>
      </div>

      {/* Stamps */}
      <div
        style={{
          marginTop: 20,
          display: "grid",
          gridTemplateColumns: "repeat(5, 48px)",
          justifyContent: "space-between",
          rowGap: 14,
        }}
      >
        {stampTimes.map((t, i) => (
          <Stamp key={i} fillAt={t} size={48} glow={i === total - 1} />
        ))}
      </div>

      {/* Secondary fields */}
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 22 }}>
        <div>
          <div style={label}>MEMBER</div>
          <div style={{ fontSize: 17, fontWeight: 500, marginTop: 3 }}>{member}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={label}>REWARD</div>
          <div style={{ fontSize: 17, fontWeight: 500, marginTop: 3, color: complete > 0.5 ? COLORS.gold : COLORS.text }}>
            {complete > 0.5 ? "Ready to redeem" : "Free drink"}
          </div>
        </div>
      </div>

      {/* Pass QR */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 22, gap: 8 }}>
        <div style={{ background: "#fff", padding: 9, borderRadius: 10 }}>
          <QrPattern size={118} color={COLORS.navy} seed={31} />
        </div>
        <div style={{ fontSize: 12, color: "rgba(248,250,252,0.6)", letterSpacing: "0.04em" }}>
          Staff scan at checkout
        </div>
      </div>
    </div>
  );
};
