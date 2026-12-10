import { useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../../theme";
import { fadeUp, rise } from "../shared/motion";

/** Rows that slide in one by one, each with a gold check (or a slate cross). */
export const CheckList: React.FC<{ items: string[]; at: number; gap?: number; mark?: "check" | "cross" }> = ({
  items,
  at,
  gap = 12,
  mark = "check",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24, width: 760 }}>
      {items.map((item, i) => {
        const p = rise(frame, fps, at + i * gap, 22);
        return (
          <div
            key={item}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 26,
              padding: "30px 36px",
              borderRadius: 28,
              background: "rgba(248,250,252,0.05)",
              border: "1.5px solid rgba(148,163,184,0.18)",
              ...fadeUp(p, 50),
            }}
          >
            <div
              style={{
                flex: "0 0 auto",
                width: 56,
                height: 56,
                borderRadius: 28,
                background: mark === "check" ? COLORS.gold : "rgba(148,163,184,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width={28} height={28} viewBox="0 0 24 24">
                {mark === "check" ? (
                  <path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke={COLORS.navy} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
                ) : (
                  <path d="M6 6l12 12M18 6L6 18" fill="none" stroke={COLORS.text} strokeWidth={3} strokeLinecap="round" />
                )}
              </svg>
            </div>
            <div style={{ fontFamily: FONTS.sans, fontWeight: 700, fontSize: 46, letterSpacing: "-0.02em", color: COLORS.text }}>{item}</div>
          </div>
        );
      })}
    </div>
  );
};
