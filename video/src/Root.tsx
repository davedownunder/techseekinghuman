import { Composition } from "remotion";
import { Short } from "./Short";
import data from "./data.json";

export const Root: React.FC = () => (
  <Composition
    id="HomeAssistantShort"
    component={Short}
    durationInFrames={data.totalFrames}
    fps={data.fps}
    width={1080}
    height={1920}
  />
);
