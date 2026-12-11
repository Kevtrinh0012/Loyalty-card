import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { PhoneFrame } from "../../components/PhoneFrame";
import { Notification } from "../../components/Notification";
import { rise } from "../shared/motion";
import { VisualSlot } from "../shared/ReelShell";
import { LockScreen } from "./LockScreen";

/**
 * Lock-screen phone, plus an enlarged copy of the alert that floats over it,
 * so the message is readable on a small phone screen.
 */
export const PhoneWithCallout: React.FC<{ time: string; date: string; notifyAt: number; body?: string }> = ({
  time,
  date,
  notifyAt,
  body,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = rise(frame, fps, 0, 30);
  const zoomAt = notifyAt + 22;
  const zoom = rise(frame, fps, zoomAt, 24);
  return (
    <VisualSlot top={660}>
      <div style={{ position: "relative" }}>
        <div
          style={{
            transform: `translateY(${interpolate(p, [0, 1], [700, 0])}px) scale(0.96)`,
            transformOrigin: "top center",
            opacity: 1 - zoom * 0.45,
          }}
        >
          <PhoneFrame time="" screenBackground="#0B132B">
            <LockScreen time={time} date={date} notifyAt={notifyAt} body={body} />
          </PhoneFrame>
        </div>
        {frame >= zoomAt ? (
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 250,
              width: 376,
              marginLeft: -188,
              transform: `scale(${interpolate(zoom, [0, 1], [1, 2.15])})`,
              transformOrigin: "top center",
              filter: `drop-shadow(0 ${30 * zoom}px ${40 * zoom}px rgba(0,0,0,0.45))`,
            }}
          >
            <div style={{ position: "relative", height: 100 }}>
              <Notification at={-100} top={0} body={body} />
            </div>
          </div>
        ) : null}
      </div>
    </VisualSlot>
  );
};
