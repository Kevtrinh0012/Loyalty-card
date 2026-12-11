import { Composition, Folder } from "remotion";
import { TapwellExplainer } from "./TapwellExplainer";
import { VIDEO } from "./theme";
import { REEL, sec } from "./reels/shared/reelTheme";
import { defaultReelProps } from "./reels/shared/ReelShell";
import { Reel1WhatItIs } from "./reels/reel1/Reel1WhatItIs";
import { REEL1_SECONDS } from "./reels/reel1/script";
import { Reel2Counter } from "./reels/reel2/Reel2Counter";
import { REEL2_SECONDS } from "./reels/reel2/script";
import { Reel3Benefits } from "./reels/reel3/Reel3Benefits";
import { REEL3_SECONDS } from "./reels/reel3/script";
import { Reel4MatchaShop } from "./reels/stick/Reel4MatchaShop";
import { REEL4_SECONDS } from "./reels/stick/script";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="TapwellExplainer"
        component={TapwellExplainer}
        durationInFrames={VIDEO.durationInFrames}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Folder name="Cafe-Reels">
        <Composition
          id="Reel1-WhatItIs"
          component={Reel1WhatItIs}
          durationInFrames={sec(REEL1_SECONDS)}
          fps={REEL.fps}
          width={REEL.width}
          height={REEL.height}
          defaultProps={defaultReelProps}
        />
        <Composition
          id="Reel2-HowItWorks"
          component={Reel2Counter}
          durationInFrames={sec(REEL2_SECONDS)}
          fps={REEL.fps}
          width={REEL.width}
          height={REEL.height}
          defaultProps={defaultReelProps}
        />
        <Composition
          id="Reel3-WhyCafes"
          component={Reel3Benefits}
          durationInFrames={sec(REEL3_SECONDS)}
          fps={REEL.fps}
          width={REEL.width}
          height={REEL.height}
          defaultProps={defaultReelProps}
        />
        <Composition
          id="Reel4-MatchaShop"
          component={Reel4MatchaShop}
          durationInFrames={sec(REEL4_SECONDS)}
          fps={REEL.fps}
          width={REEL.width}
          height={REEL.height}
          defaultProps={defaultReelProps}
        />
      </Folder>
    </>
  );
};
