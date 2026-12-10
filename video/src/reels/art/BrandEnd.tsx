import { useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../../theme";
import { fadeUp, rise } from "../shared/motion";

/** Stacked Tapwell lockup for the end of a Reel. */
export const BrandEnd: React.FC<{ at: number; line: string }> = ({ at, line }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = rise(frame, fps, at, 26);
  const b = rise(frame, fps, at + 8, 26);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 22, ...fadeUp(a, 30) }}>
        <div style={{ width: 84, height: 84, borderRadius: 24, background: COLORS.gold, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width={52} height={52} viewBox="0 0 40 40">
            <circle cx={20} cy={20} r={15} fill="none" stroke={COLORS.navy} strokeWidth={3} />
            <path d="M13 20.5l4.6 4.6L27.5 15" fill="none" stroke={COLORS.navy} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div style={{ fontFamily: FONTS.sans, fontWeight: 700, fontSize: 80, letterSpacing: "-0.03em", color: COLORS.text }}>Tapwell</div>
      </div>
      <div style={{ fontFamily: FONTS.serif, fontStyle: "italic", fontSize: 44, color: COLORS.slate, textAlign: "center", ...fadeUp(b, 20) }}>
        {line}
      </div>
    </div>
  );
};
