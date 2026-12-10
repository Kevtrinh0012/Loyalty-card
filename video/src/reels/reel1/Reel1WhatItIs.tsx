import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../../theme";
import { PhoneFrame, WalletHeader } from "../../components/PhoneFrame";
import { QrStand } from "../../components/QrStand";
import { WalletPass } from "../../components/WalletPass";
import { BrandEnd } from "../art/BrandEnd";
import { CheckList } from "../art/CheckList";
import { IcedCup } from "../art/IcedCup";
import { WashingMachine } from "../art/WashingMachine";
import { BeatLayer, Span } from "../shared/BeatLayer";
import { CaptionBeat } from "../shared/CaptionBeat";
import { fadeUp, ramp, rise } from "../shared/motion";
import { ReelShell, VisualSlot, type ReelProps } from "../shared/ReelShell";
import { sec } from "../shared/reelTheme";
import { REEL1 } from "./script";

const Chip: React.FC<{ text: string; at: number }> = ({ text, at }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = rise(frame, fps, at, 20);
  return (
    <div
      style={{
        padding: "14px 26px",
        borderRadius: 40,
        background: "rgba(248,250,252,0.06)",
        border: "1.5px solid rgba(148,163,184,0.25)",
        color: COLORS.text,
        fontFamily: FONTS.sans,
        fontWeight: 600,
        fontSize: 30,
        ...fadeUp(p, 20),
      }}
    >
      {text}
    </div>
  );
};

/** Beat 1: Jess's morning iced latte. */
const MorningCup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = rise(frame, fps, 6, 30);
  return (
    <VisualSlot>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}>
        <div style={fadeUp(p, 80)}>
          <IcedCup drink="latte" size={1.25} />
        </div>
        <Chip text="Jess · 7:52 AM, every weekday" at={20} />
      </div>
    </VisualSlot>
  );
};

/** Beat 2: the paper card ends up in the wash. */
const Laundry: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = rise(frame, fps, 2, 26);
  return (
    <VisualSlot>
      <div style={fadeUp(p, 60)}>
        <WashingMachine cardInAt={14} />
      </div>
    </VisualSlot>
  );
};

/** Beats 3-4: phone with the pass, then the counter QR joins and stamps fill. */
const PhoneStory: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = rise(frame, fps, 0, 30);
  const beat4 = sec(REEL1[3].start - REEL1[2].start); // local frame where beat 4 starts
  const split = rise(frame, fps, beat4, 26);
  const stamps = [beat4 + 52, beat4 + 64, beat4 + 76, ...Array(7).fill(99999)];
  const chip = rise(frame, fps, 34, 20) * (1 - ramp(frame, beat4 - 10, beat4));

  return (
    <VisualSlot top={660}>
      <div style={{ position: "relative", width: 1080, height: 830, display: "flex", justifyContent: "center" }}>
        <div
          style={{
            position: "absolute",
            left: 120,
            bottom: 40,
            opacity: split,
            transform: `translateX(${(1 - split) * -80}px) scale(0.9)`,
            transformOrigin: "bottom left",
          }}
        >
          <QrStand enterAt={beat4} exitAt={99999} scanStart={beat4 + 16} scanEnd={beat4 + 48} showCaption={false} />
        </div>
        <div
          style={{
            transform: `translate(${split * 170}px, ${interpolate(enter, [0, 1], [700, 0]) + split * 60}px) scale(${0.96 - split * 0.16})`,
            transformOrigin: "top center",
          }}
        >
          <PhoneFrame>
            <WalletHeader />
            <div style={{ display: "flex", justifyContent: "center" }}>
              <WalletPass stampTimes={stamps} member="Jess R." />
            </div>
          </PhoneFrame>
        </div>
        <div style={{ position: "absolute", bottom: -10, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: chip }}>
          <div
            style={{
              padding: "16px 30px",
              borderRadius: 40,
              background: COLORS.gold,
              color: COLORS.navy,
              fontFamily: FONTS.sans,
              fontWeight: 800,
              fontSize: 32,
              letterSpacing: "-0.01em",
            }}
          >
            No app to download
          </div>
        </div>
      </div>
    </VisualSlot>
  );
};

/** Beat 5: what the cafe gets, then the Tapwell lockup. */
const CafeWins: React.FC = () => {
  const frame = useCurrentFrame();
  const brandAt = 96;
  const out = ramp(frame, brandAt - 12, brandAt);
  return (
    <>
      <VisualSlot>
        <div style={{ opacity: 1 - out, transform: `translateY(${-out * 30}px)` }}>
          <CheckList items={["No cards to print", "Regulars who return"]} at={14} />
        </div>
      </VisualSlot>
      <VisualSlot>
        <BrandEnd at={brandAt} line="Loyalty stamp cards for cafes." />
      </VisualSlot>
    </>
  );
};

export const Reel1WhatItIs: React.FC<ReelProps> = (props) => {
  const [b1, b2, b3, b4, b5] = REEL1;
  return (
    <ReelShell {...props} tag="TAPWELL · FOR CAFES">
      <CaptionBeat beat={b1} />
      <CaptionBeat beat={b2} />
      <CaptionBeat beat={b3} />
      <CaptionBeat beat={b4} />
      <CaptionBeat beat={b5} hold />

      <BeatLayer beat={b1}>
        <MorningCup />
      </BeatLayer>
      <BeatLayer beat={b2}>
        <Laundry />
      </BeatLayer>
      <Span start={b3.start} end={b4.end}>
        <PhoneStory />
      </Span>
      <BeatLayer beat={b5} hold>
        <CafeWins />
      </BeatLayer>
    </ReelShell>
  );
};
