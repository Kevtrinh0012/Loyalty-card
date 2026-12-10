import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Eyebrow } from "../components/Eyebrow";
import { Headline } from "../components/Headline";
import { QrStand } from "../components/QrStand";
import { T } from "../timing";
import { LAYOUT } from "./layout";

/** 4s-10s: "NO APP TO DOWNLOAD" + counter QR stand with a scan beam. */
export const Scene2Proof: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < T.proofIn - 2 || frame > T.proofOut + 30) return null;

  return (
    <AbsoluteFill>
      <div style={LAYOUT.left}>
        <Eyebrow index="02" label="HOW IT WORKS" enterAt={T.proofIn} exitAt={T.proofOut} />
        <Headline
          enterAt={T.proofIn}
          exitAt={T.proofOut}
          lines={[{ text: "NO APP", variant: "pill" }, { text: "TO DOWNLOAD" }]}
        />
        <div style={{ marginTop: 56 }}>
          <QrStand enterAt={T.standIn} exitAt={T.proofOut} scanStart={T.scanStart} scanEnd={T.scanEnd} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
