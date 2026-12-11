import { AbsoluteFill } from "remotion";
import { Background } from "./components/Background";
import { Phone } from "./components/Phone";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Proof } from "./scenes/Scene2Proof";
import { Scene3Payoff } from "./scenes/Scene3Payoff";
import { LAYOUT } from "./scenes/layout";
import { T } from "./timing";

/** Tapwell 15s explainer: Hook -> Scan & Stamp -> Payoff. */
export const TapwellExplainer: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background />
      <Scene1Hook />
      <Scene2Proof />
      <Scene3Payoff />
      {/* The phone carries across scenes 2 and 3, so it lives outside them. */}
      <div style={{ ...LAYOUT.right, alignItems: "center" }}>
        <Phone enterAt={T.phoneIn} stampTimes={T.stamps} notifyAt={T.notification} />
      </div>
    </AbsoluteFill>
  );
};
