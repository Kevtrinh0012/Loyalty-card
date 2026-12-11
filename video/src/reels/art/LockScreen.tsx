import { COLORS } from "../../theme";
import { Notification } from "../../components/Notification";

/** Phone lock screen content with one Wallet notification. */
export const LockScreen: React.FC<{ time: string; date: string; notifyAt: number; title?: string; body?: string }> = ({
  time,
  date,
  notifyAt,
  title,
  body,
}) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: `radial-gradient(120% 70% at 50% 100%, ${COLORS.forest} 0%, #0B1A26 55%, ${COLORS.navy} 100%)`,
      color: COLORS.text,
    }}
  >
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 74 }}>
      <svg width="18" height="22" viewBox="0 0 18 22">
        <rect x="1" y="9" width="16" height="12" rx="3" fill="rgba(248,250,252,0.85)" />
        <path d="M4.5 9V6.5a4.5 4.5 0 0 1 9 0V9" fill="none" stroke="rgba(248,250,252,0.85)" strokeWidth="2" />
      </svg>
      <div style={{ fontSize: 20, fontWeight: 500, marginTop: 10, opacity: 0.85 }}>{date}</div>
      <div style={{ fontSize: 104, fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1 }}>{time}</div>
    </div>
    <Notification at={notifyAt} top={330} fromBelow title={title} body={body} />
  </div>
);
