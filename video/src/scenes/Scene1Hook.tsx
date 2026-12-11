import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Eyebrow } from "../components/Eyebrow";
import { Headline } from "../components/Headline";
import { PaperPunchCard } from "../components/PaperPunchCard";
import { T } from "../timing";
import { LAYOUT } from "./layout";

/** 0s-4s: "PAPER PUNCH CARDS GET LOST" + paper card sliding away. */
export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame > T.hookOut + 30) return null;

  return (
    <AbsoluteFill>
      <div style={LAYOUT.left}>
        <Eyebrow index="01" label="THE PROBLEM" enterAt={T.hookIn} exitAt={T.hookOut} />
        <Headline
          enterAt={T.hookIn}
          exitAt={T.hookOut}
          lines={[{ text: "PAPER PUNCH" }, { text: "CARDS" }, { text: "GET LOST", variant: "pill" }]}
        />
      </div>
      <div style={{ ...LAYOUT.right, alignItems: "center" }}>
        <PaperPunchCard enterAt={T.paperIn} exitAt={T.paperOut} />
      </div>
    </AbsoluteFill>
  );
};
