import { useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../../theme";
import { BeatLayer } from "./BeatLayer";
import { KineticCaption } from "./KineticCaption";
import { fadeUp, rise } from "./motion";
import { CaptionSlot } from "./ReelShell";
import type { Beat } from "./reelTheme";

const Eyebrow: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = rise(frame, fps, 0, 16);
  return (
    <div style={{ display: "flex", justifyContent: "center", marginBottom: 22, ...fadeUp(p, 16) }}>
      <div
        style={{
          fontFamily: FONTS.sans,
          fontWeight: 700,
          fontSize: 26,
          letterSpacing: "0.2em",
          color: COLORS.gold,
        }}
      >
        {text}
      </div>
    </div>
  );
};

/** The caption for one beat, timed to that beat's voiceover line. */
export const CaptionBeat: React.FC<{ beat: Beat; eyebrow?: string; size?: number; hold?: boolean; top?: number }> = ({
  beat,
  eyebrow,
  size,
  hold,
  top,
}) => (
  <BeatLayer beat={beat} hold={hold}>
    <CaptionSlot top={top}>
      {eyebrow ? <Eyebrow text={eyebrow} /> : null}
      <KineticCaption text={beat.caption} enterAt={eyebrow ? 4 : 2} size={size} />
    </CaptionSlot>
  </BeatLayer>
);
