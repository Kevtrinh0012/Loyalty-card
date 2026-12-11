import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { COLORS, FONTS } from "../../theme";
import { fadeUp, rise } from "../shared/motion";

const ROWS = [
  ["Maya C.", 9, "Back 3 days ago"],
  ["Jess R.", 7, "Back yesterday"],
  ["Daniel T.", 4, "Back today"],
  ["Priya S.", 2, "New this week"],
];

/** Owner view of a sample shop: who is coming back, and how close they are. */
export const OwnerStats: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = rise(frame, fps, 0, 22);
  return (
    <div
      style={{
        width: 820,
        borderRadius: 40,
        background: "#121B2E",
        border: "1.5px solid rgba(148,163,184,0.2)",
        boxShadow: "0 50px 100px rgba(0,0,0,0.45)",
        padding: 40,
        fontFamily: FONTS.sans,
        color: COLORS.text,
        ...fadeUp(p, 80),
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 26 }}>
        <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: "0.14em", color: COLORS.slate }}>YOUR REGULARS</div>
        <div style={{ fontFamily: FONTS.serif, fontSize: 34, color: COLORS.gold }}>Matcha &amp; Crumb</div>
      </div>
      {ROWS.map(([name, stamps, when], i) => {
        const r = rise(frame, fps, 8 + i * 6, 20);
        const fill = interpolate(r, [0, 1], [0, (stamps as number) / 10]);
        return (
          <div
            key={name as string}
            style={{
              padding: "22px 0",
              borderTop: i === 0 ? "none" : "1.5px solid rgba(148,163,184,0.12)",
              ...fadeUp(r, 30),
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={{ fontSize: 38, fontWeight: 700 }}>{name}</span>
              <span style={{ fontSize: 28, color: COLORS.slate }}>
                <span style={{ color: COLORS.text, fontWeight: 700 }}>{stamps}/10</span> · {when}
              </span>
            </div>
            <div style={{ marginTop: 14, height: 12, borderRadius: 6, background: "rgba(148,163,184,0.16)", overflow: "hidden" }}>
              <div style={{ width: `${fill * 100}%`, height: "100%", borderRadius: 6, background: `linear-gradient(90deg, ${COLORS.forestLight}, ${COLORS.gold})` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
};
