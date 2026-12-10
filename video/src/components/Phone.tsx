import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SMOOTH } from "../theme";
import { Notification } from "./Notification";
import { PhoneFrame, WalletHeader } from "./PhoneFrame";
import { WalletPass } from "./WalletPass";

export { PHONE } from "./PhoneFrame";

/** Explainer phone: Wallet pass, slides in from the right, banner at notifyAt. */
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

  return (
    <PhoneFrame
      style={{
        transform: `translateX(${interpolate(p, [0, 1], [520, 0])}px)`,
        opacity: interpolate(p, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
      }}
    >
      <div style={{ transform: `translateY(${shift * 84}px)` }}>
        <WalletHeader />
        <div style={{ display: "flex", justifyContent: "center" }}>
          <WalletPass stampTimes={stampTimes} />
        </div>
      </div>
      <Notification at={notifyAt} />
    </PhoneFrame>
  );
};
