import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../../theme";
import { PhoneFrame } from "../../components/PhoneFrame";
import { QrStand } from "../../components/QrStand";
import { AddToWalletSheet } from "../art/AddToWalletSheet";
import { BrandEnd } from "../art/BrandEnd";
import { CheckList } from "../art/CheckList";
import { PhoneWithCallout } from "../art/PhoneWithCallout";
import { StaffScanner } from "../art/StaffScanner";
import { BeatLayer } from "../shared/BeatLayer";
import { CaptionBeat } from "../shared/CaptionBeat";
import { fadeUp, ramp, rise } from "../shared/motion";
import { ReelShell, VisualSlot, type ReelProps } from "../shared/ReelShell";
import { REEL2 } from "./script";

const STEPS = [
  ["01", "Scan to join", "Counter QR → Apple Wallet"],
  ["02", "Scan to stamp", "Barista scans the pass"],
  ["03", "Reward unlocks", "Alert on the lock screen"],
];

/** Beat 1: the three steps as a numbered list. */
const StepList: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <VisualSlot>
      <div style={{ display: "flex", flexDirection: "column", gap: 26, width: 800 }}>
        {STEPS.map(([n, title, sub], i) => {
          const p = rise(frame, fps, 10 + i * 9, 22);
          return (
            <div
              key={n}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 34,
                padding: "34px 40px",
                borderRadius: 32,
                background: i === 0 ? COLORS.forest : "rgba(248,250,252,0.05)",
                border: `1.5px solid ${i === 0 ? "rgba(200,164,100,0.5)" : "rgba(148,163,184,0.18)"}`,
                ...fadeUp(p, 60),
              }}
            >
              <div style={{ fontFamily: FONTS.serif, fontSize: 92, lineHeight: 1, color: COLORS.gold, width: 110 }}>{n}</div>
              <div>
                <div style={{ fontFamily: FONTS.sans, fontWeight: 800, fontSize: 50, letterSpacing: "-0.02em", color: COLORS.text }}>{title}</div>
                <div style={{ fontFamily: FONTS.sans, fontSize: 30, color: COLORS.slate, marginTop: 6 }}>{sub}</div>
              </div>
            </div>
          );
        })}
      </div>
    </VisualSlot>
  );
};

/** Beat 2: counter QR gets scanned, then the pass is added to Wallet. */
const JoinFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const swap = ramp(frame, 62, 78);
  const phone = rise(frame, fps, 66, 28);
  return (
    <>
      <VisualSlot>
        <div style={{ opacity: 1 - swap, transform: `scale(${1.5 - swap * 0.2})` }}>
          <QrStand enterAt={2} exitAt={99999} scanStart={22} scanEnd={56} showCaption={false} />
        </div>
      </VisualSlot>
      <VisualSlot top={660}>
        <div style={{ transform: `translateY(${interpolate(phone, [0, 1], [700, 0])}px) scale(0.96)`, transformOrigin: "top center" }}>
          {frame >= 60 ? (
            <PhoneFrame>
              <AddToWalletSheet sheetAt={78} tapAt={128} member="Jess R." />
            </PhoneFrame>
          ) : null}
        </div>
      </VisualSlot>
    </>
  );
};

/** Beat 3: barista scans the pass. */
const StampFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = rise(frame, fps, 2, 28);
  return (
    <VisualSlot>
      <div style={fadeUp(p, 80)}>
        <StaffScanner scanAt={22} doneAt={58} before={3} customer="Jess R. · iced oat latte" />
      </div>
    </VisualSlot>
  );
};

/** Beat 4: lock screen alert. */
const RewardAlert: React.FC = () => <PhoneWithCallout time="8:14" date="Thursday, December 10" notifyAt={30} />;

/** Beat 5: why owners like it, then the lockup. */
const LineMoves: React.FC = () => {
  const frame = useCurrentFrame();
  const brandAt = 78;
  const out = ramp(frame, brandAt - 12, brandAt);
  return (
    <>
      <VisualSlot>
        <div style={{ opacity: 1 - out, transform: `translateY(${-out * 30}px)` }}>
          <CheckList items={["No hole punch", "No app to download", "No slowdown at the till"]} at={8} gap={9} />
        </div>
      </VisualSlot>
      <VisualSlot>
        <BrandEnd at={brandAt} line="Stamp cards in Apple Wallet, for cafes." />
      </VisualSlot>
    </>
  );
};

export const Reel2Counter: React.FC<ReelProps> = (props) => {
  const [b1, b2, b3, b4, b5] = REEL2;
  return (
    <ReelShell {...props} tag="HOW TAPWELL WORKS">
      <CaptionBeat beat={b1} />
      <CaptionBeat beat={b2} eyebrow="STEP 01 · FIRST VISIT" />
      <CaptionBeat beat={b3} eyebrow="STEP 02 · EVERY VISIT" />
      <CaptionBeat beat={b4} eyebrow="STEP 03 · 10TH STAMP" />
      <CaptionBeat beat={b5} hold />

      <BeatLayer beat={b1}>
        <StepList />
      </BeatLayer>
      <BeatLayer beat={b2}>
        <JoinFlow />
      </BeatLayer>
      <BeatLayer beat={b3}>
        <StampFlow />
      </BeatLayer>
      <BeatLayer beat={b4}>
        <RewardAlert />
      </BeatLayer>
      <BeatLayer beat={b5} hold>
        <LineMoves />
      </BeatLayer>
    </ReelShell>
  );
};
