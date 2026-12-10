import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../../theme";
import { QrPattern } from "../../components/QrPattern";
import { ramp, rise } from "../shared/motion";

const MINT = "#10B981";

/** Staff scanner panel: viewfinder reads the customer's pass QR, then confirms +1 stamp. */
export const StaffScanner: React.FC<{ scanAt: number; doneAt: number; before: number; customer: string }> = ({
  scanAt,
  doneAt,
  before,
  customer,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sweep = ramp(frame, scanAt, doneAt);
  const beam = (1 - Math.cos(sweep * Math.PI * 2)) / 2;
  const beamOn = frame >= scanAt && frame < doneAt ? 1 : 0;
  const ok = rise(frame, fps, doneAt, 18);
  const stamps = frame >= doneAt + 8 ? before + 1 : before;
  const newDot = rise(frame, fps, doneAt + 8, 16);
  const bracket = frame >= doneAt ? MINT : COLORS.gold;

  const corner = (pos: React.CSSProperties, rot: number) => (
    <div
      style={{
        position: "absolute",
        width: 70,
        height: 70,
        borderTop: `8px solid ${bracket}`,
        borderLeft: `8px solid ${bracket}`,
        borderTopLeftRadius: 18,
        transform: `rotate(${rot}deg)`,
        ...pos,
      }}
    />
  );

  return (
    <div
      style={{
        width: 780,
        borderRadius: 40,
        background: "#121B2E",
        border: "1.5px solid rgba(148,163,184,0.2)",
        boxShadow: "0 50px 100px rgba(0,0,0,0.45)",
        padding: 36,
        fontFamily: FONTS.sans,
        color: COLORS.text,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
        <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: "0.14em", color: COLORS.slate }}>STAFF SCANNER</div>
        <div style={{ fontFamily: FONTS.serif, fontSize: 32, color: COLORS.gold }}>Matcha &amp; Crumb</div>
      </div>
      <div
        style={{
          position: "relative",
          height: 520,
          borderRadius: 28,
          background: "radial-gradient(circle at 50% 40%, #2A3550 0%, #0A0F1C 80%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <div style={{ background: "#fff", padding: 18, borderRadius: 20, transform: `scale(${1 - ok * 0.04})` }}>
          <QrPattern size={300} color={COLORS.navy} seed={31} />
        </div>
        {corner({ top: 60, left: 130 }, 0)}
        {corner({ top: 60, right: 130 }, 90)}
        {corner({ bottom: 60, right: 130 }, 180)}
        {corner({ bottom: 60, left: 130 }, 270)}
        <div
          style={{
            position: "absolute",
            left: 150,
            right: 150,
            top: 90 + beam * 340,
            height: 4,
            borderRadius: 2,
            background: COLORS.gold,
            boxShadow: `0 0 24px ${COLORS.gold}`,
            opacity: beamOn,
          }}
        />
      </div>
      {/* Result row */}
      <div
        style={{
          marginTop: 28,
          height: 120,
          borderRadius: 24,
          background: interpolate(ok, [0, 1], [0, 1]) > 0.5 ? "rgba(16,185,129,0.12)" : "rgba(148,163,184,0.08)",
          border: `1.5px solid ${ok > 0.5 ? "rgba(16,185,129,0.5)" : "rgba(148,163,184,0.15)"}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 30px",
        }}
      >
        <div>
          <div style={{ fontSize: 30, fontWeight: 700, color: ok > 0.5 ? MINT : COLORS.slate }}>
            {ok > 0.5 ? "+1 stamp added" : "Point at the guest's pass"}
          </div>
          <div style={{ fontSize: 22, color: COLORS.slate, marginTop: 4 }}>{customer}</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {Array.from({ length: 10 }).map((_, i) => {
            const filled = i < stamps;
            const isNew = i === before;
            return (
              <div
                key={i}
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 11,
                  border: "2px solid rgba(248,250,252,0.25)",
                  background: filled ? COLORS.gold : "transparent",
                  transform: isNew && filled ? `scale(${0.4 + newDot * 0.6})` : undefined,
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
