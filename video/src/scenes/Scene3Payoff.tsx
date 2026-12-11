import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BrandLockup } from "../components/BrandLockup";
import { Eyebrow } from "../components/Eyebrow";
import { Headline } from "../components/Headline";
import { T } from "../timing";
import { LAYOUT } from "./layout";

/** 10s-15s: "BRING REGULARS BACK AUTOMATICALLY." + Tapwell lockup. */
export const Scene3Payoff: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < T.payoffIn - 2) return null;

  return (
    <AbsoluteFill>
      <div style={LAYOUT.left}>
        <Eyebrow index="03" label="THE PAYOFF" enterAt={T.payoffIn} />
        <Headline
          enterAt={T.payoffIn}
          lines={[
            { text: "BRING REGULARS" },
            { text: "BACK", variant: "pill" },
            { text: "AUTOMATICALLY.", variant: "serif" },
          ]}
        />
      </div>
      <div style={{ position: "absolute", left: LAYOUT.left.left, bottom: 112 }}>
        <BrandLockup enterAt={T.lockup} />
      </div>
    </AbsoluteFill>
  );
};
