import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../../theme";
import { WalletHeader } from "../../components/PhoneFrame";
import { WalletPass } from "../../components/WalletPass";
import { ramp, rise } from "../shared/motion";

/**
 * Phone screen content: an "Add pass" sheet rises, "Add" is tapped at `tapAt`,
 * then the sheet drops away to show the pass saved in Wallet.
 */
export const AddToWalletSheet: React.FC<{ sheetAt: number; tapAt: number; member?: string }> = ({ sheetAt, tapAt, member }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sheet = rise(frame, fps, sheetAt, 22);
  const away = rise(frame, fps, tapAt + 8, 20);
  const ripple = ramp(frame, tapAt, tapAt + 16);
  const toast = rise(frame, fps, tapAt + 22, 18);

  return (
    <>
      {/* Underneath: Wallet with the new pass */}
      <div style={{ opacity: away }}>
        <WalletHeader />
        <div style={{ display: "flex", justifyContent: "center", transform: `scale(${0.96 + away * 0.04})` }}>
          <WalletPass stampTimes={Array.from({ length: 10 }, () => 99999)} member={member} />
        </div>
      </div>
      {/* Saved toast */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: `translate(-50%, ${(1 - toast) * 20}px)`,
          opacity: toast,
          padding: "10px 18px",
          borderRadius: 30,
          background: COLORS.forest,
          border: `1.5px solid ${COLORS.gold}`,
          color: COLORS.text,
          fontSize: 15,
          fontWeight: 600,
          whiteSpace: "nowrap",
          zIndex: 25,
        }}
      >
        ✓ Added to Wallet
      </div>
      {/* The sheet */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          top: 70,
          borderRadius: "28px 28px 0 0",
          background: "#1A2234",
          transform: `translateY(${interpolate(sheet, [0, 1], [760, 0]) + away * 780}px)`,
          zIndex: 10,
          paddingTop: 18,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 22px 18px", fontSize: 17 }}>
          <span style={{ color: COLORS.slate }}>Cancel</span>
          <span style={{ color: COLORS.text, fontWeight: 600 }}>New pass</span>
          <span style={{ position: "relative", color: COLORS.gold, fontWeight: 700 }}>
            Add
            <span
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: 60,
                height: 60,
                marginLeft: -30,
                marginTop: -30,
                borderRadius: 30,
                background: "rgba(200,164,100,0.35)",
                transform: `scale(${0.3 + ripple})`,
                opacity: frame >= tapAt ? 1 - ripple : 0,
              }}
            />
          </span>
        </div>
        <div style={{ display: "flex", justifyContent: "center", transform: "scale(0.94)", transformOrigin: "top center" }}>
          <WalletPass stampTimes={Array.from({ length: 10 }, () => 99999)} member={member} />
        </div>
      </div>
    </>
  );
};
