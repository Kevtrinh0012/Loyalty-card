import { interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONTS } from "../../theme";

/** Flat washing machine. A tiny paper punch card turns slowly inside the drum. */
export const WashingMachine: React.FC<{ cardInAt: number }> = ({ cardInAt }) => {
  const frame = useCurrentFrame();
  const t = Math.max(0, frame - cardInAt);
  const drop = interpolate(frame, [cardInAt, cardInAt + 18], [-240, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const spin = t * 2.2; // degrees per frame: calm, steady
  const fade = interpolate(t, [30, 70], [1, 0.45], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      style={{
        width: 520,
        height: 600,
        borderRadius: 40,
        background: "linear-gradient(180deg, #E8EDF4 0%, #CBD5E1 100%)",
        boxShadow: "0 50px 100px rgba(0,0,0,0.45)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* control strip */}
      <div style={{ height: 96, borderBottom: "3px solid rgba(15,23,42,0.08)", display: "flex", alignItems: "center", padding: "0 36px", gap: 18 }}>
        <div style={{ width: 54, height: 54, borderRadius: 27, background: "#94A3B8" }} />
        <div style={{ flex: 1, height: 14, borderRadius: 7, background: "rgba(15,23,42,0.12)" }} />
        <div style={{ width: 16, height: 16, borderRadius: 8, background: COLORS.gold }} />
      </div>
      {/* door */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 140,
          width: 380,
          height: 380,
          marginLeft: -190,
          borderRadius: 190,
          background: "#94A3B8",
          padding: 26,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: "50%",
            overflow: "hidden",
            position: "relative",
            background: "radial-gradient(circle at 40% 35%, #33507A 0%, #182640 70%)",
          }}
        >
          {/* water line */}
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "46%", background: "rgba(125,170,220,0.35)" }} />
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 170,
              height: 100,
              marginLeft: -85,
              marginTop: -50,
              borderRadius: 10,
              background: COLORS.paper,
              opacity: fade,
              transform: `translateY(${drop}px) rotate(${spin}deg)`,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: 12,
            }}
          >
            <div style={{ fontFamily: FONTS.serif, fontSize: 18, color: COLORS.paperInk }}>Matcha &amp; Crumb</div>
            <div style={{ display: "flex", gap: 6 }}>
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} style={{ width: 20, height: 20, borderRadius: 10, border: "2px solid rgba(59,51,38,0.35)", background: i < 3 ? COLORS.navy : "transparent" }} />
              ))}
            </div>
          </div>
          {/* glass highlight */}
          <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 45%)" }} />
        </div>
      </div>
    </div>
  );
};
