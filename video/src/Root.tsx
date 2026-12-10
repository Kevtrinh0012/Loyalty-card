import { Composition } from "remotion";
import { TapwellExplainer } from "./TapwellExplainer";
import { VIDEO } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="TapwellExplainer"
      component={TapwellExplainer}
      durationInFrames={VIDEO.durationInFrames}
      fps={VIDEO.fps}
      width={VIDEO.width}
      height={VIDEO.height}
    />
  );
};
