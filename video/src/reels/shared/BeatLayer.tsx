import { AbsoluteFill, interpolate, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { beatFrames, type Beat } from "./reelTheme";

/** Fades/lifts its children out over the last few frames of the sequence. */
const ExitFade: React.FC<{ children: React.ReactNode; exitFrames: number; hold?: boolean }> = ({
  children,
  exitFrames,
  hold,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = hold
    ? 0
    : interpolate(frame, [durationInFrames - exitFrames, durationInFrames], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  return (
    <AbsoluteFill style={{ opacity: 1 - t, transform: `translateY(${-28 * t}px)` }}>{children}</AbsoluteFill>
  );
};

/** One beat on screen: a Sequence with a soft exit. Frames inside start at 0. */
export const BeatLayer: React.FC<{
  beat: Beat;
  children: React.ReactNode;
  /** Keep on screen to the end (last beat). */
  hold?: boolean;
  exitFrames?: number;
}> = ({ beat, children, hold, exitFrames = 9 }) => {
  const { from, durationInFrames } = beatFrames(beat);
  return (
    <Sequence from={from} durationInFrames={durationInFrames} layout="none">
      <ExitFade exitFrames={exitFrames} hold={hold}>
        {children}
      </ExitFade>
    </Sequence>
  );
};

/** A Sequence spanning seconds [start, end) for visuals that cross beats. */
export const Span: React.FC<{ start: number; end: number; children: React.ReactNode; exitFrames?: number; hold?: boolean }> = ({
  start,
  end,
  children,
  exitFrames = 10,
  hold,
}) => (
  <BeatLayer beat={{ start, end, vo: "", caption: "" }} exitFrames={exitFrames} hold={hold}>
    {children}
  </BeatLayer>
);
