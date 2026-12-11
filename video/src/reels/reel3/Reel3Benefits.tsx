import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../../theme";
import { BrandEnd } from "../art/BrandEnd";
import { CheckList } from "../art/CheckList";
import { IcedCup } from "../art/IcedCup";
import { PhoneWithCallout } from "../art/PhoneWithCallout";
import { BeatLayer } from "../shared/BeatLayer";
import { CaptionBeat } from "../shared/CaptionBeat";
import { fadeUp, rise } from "../shared/motion";
import { ReelShell, VisualSlot, type ReelProps } from "../shared/ReelShell";
import { REEL3 } from "./script";

/** Beat 1: a first-time matcha. */
const FirstVisit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = rise(frame, fps, 4, 30);
  const tag = rise(frame, fps, 20, 20);
  return (
    <VisualSlot>
      <div style={{ position: "relative", ...fadeUp(p, 80) }}>
        <IcedCup drink="matcha" size={1.25} />
        <div
          style={{
            position: "absolute",
            top: 60,
            right: -150,
            padding: "14px 24px",
            borderRadius: 40,
            background: COLORS.gold,
            color: COLORS.navy,
            fontFamily: FONTS.sans,
            fontWeight: 800,
            fontSize: 30,
            ...fadeUp(tag, 20),
          }}
        >
          VISIT 1
        </div>
      </div>
    </VisualSlot>
  );
};

const VISITS = [
  ["Visit 1", "Iced matcha"],
  ["Visit 2", "Oat latte"],
  ["Visit 3", "Matcha + croissant"],
  ["Visit 4", "Iced matcha"],
];

/** Beat 2: visits stack up and the card fills. */
const VisitTrail: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = (i: number) => 10 + i * 26;
  const filled = VISITS.filter((_, i) => frame >= at(i) + 10).length;
  return (
    <VisualSlot>
      <div style={{ width: 800, display: "flex", flexDirection: "column", gap: 18 }}>
        {VISITS.map(([v, drink], i) => {
          const p = rise(frame, fps, at(i), 22);
          const done = rise(frame, fps, at(i) + 10, 16);
          return (
            <div
              key={v}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "26px 34px",
                borderRadius: 26,
                background: "rgba(248,250,252,0.05)",
                border: "1.5px solid rgba(148,163,184,0.18)",
                ...fadeUp(p, 50),
              }}
            >
              <div style={{ display: "flex", alignItems: "baseline", gap: 22 }}>
                <span style={{ fontFamily: FONTS.serif, fontSize: 48, color: COLORS.gold }}>{v}</span>
                <span style={{ fontFamily: FONTS.sans, fontSize: 32, color: COLORS.slate }}>{drink}</span>
              </div>
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 25,
                  border: "2px solid rgba(248,250,252,0.25)",
                  position: "relative",
                }}
              >
                <div style={{ position: "absolute", inset: -2, borderRadius: 26, background: COLORS.gold, transform: `scale(${done})` }} />
              </div>
            </div>
          );
        })}
        {/* Progress toward the reward */}
        <div style={{ marginTop: 18, ...fadeUp(rise(frame, fps, 14, 20), 20) }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONTS.sans, fontSize: 28, color: COLORS.slate, marginBottom: 12 }}>
            <span>Matcha &amp; Crumb card</span>
            <span style={{ color: COLORS.text, fontWeight: 700 }}>{filled} / 10 stamps</span>
          </div>
          <div style={{ height: 14, borderRadius: 7, background: "rgba(148,163,184,0.18)", overflow: "hidden" }}>
            <div
              style={{
                height: "100%",
                width: `${interpolate(frame, [at(0) + 10, at(3) + 24], [0, 40], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}%`,
                background: `linear-gradient(90deg, ${COLORS.forestLight}, ${COLORS.gold})`,
                borderRadius: 7,
              }}
            />
          </div>
        </div>
      </div>
    </VisualSlot>
  );
};

/** Beat 3: an update on the lock screen. */
const TopOfMind: React.FC = () => <PhoneWithCallout time="3:12" date="Saturday, December 12" notifyAt={30} body="You're 2 stamps from a free drink." />;

/** Beat 4: what goes away. */
const NoMore: React.FC = () => (
  <VisualSlot>
    <CheckList items={["Lost paper cards", "“Download our app”"]} at={8} gap={12} mark="cross" />
  </VisualSlot>
);

/** Beat 5: lockup. */
const Close: React.FC = () => (
  <VisualSlot>
    <BrandEnd at={20} line="Turn first-timers into regulars." />
  </VisualSlot>
);

export const Reel3Benefits: React.FC<ReelProps> = (props) => {
  const [b1, b2, b3, b4, b5] = REEL3;
  return (
    <ReelShell {...props} tag="WHY CAFES USE TAPWELL">
      <CaptionBeat beat={b1} />
      <CaptionBeat beat={b2} />
      <CaptionBeat beat={b3} />
      <CaptionBeat beat={b4} />
      <CaptionBeat beat={b5} hold />

      <BeatLayer beat={b1}>
        <FirstVisit />
      </BeatLayer>
      <BeatLayer beat={b2}>
        <VisitTrail />
      </BeatLayer>
      <BeatLayer beat={b3}>
        <TopOfMind />
      </BeatLayer>
      <BeatLayer beat={b4}>
        <NoMore />
      </BeatLayer>
      <BeatLayer beat={b5} hold>
        <Close />
      </BeatLayer>
    </ReelShell>
  );
};
