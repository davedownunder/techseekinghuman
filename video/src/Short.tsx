import { AbsoluteFill, OffthreadVideo, Sequence, staticFile } from "remotion";
import data from "./data.json";
import { Captions } from "./Captions";
import { HookTitle } from "./HookTitle";
import { EndCard } from "./EndCard";

export const Short: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "black" }}>
    {data.segments.map((seg, i) => (
      <Sequence key={i} from={seg.from} durationInFrames={seg.len}>
        <OffthreadVideo
          src={staticFile(data.src)}
          trimBefore={seg.trimBefore}
          trimAfter={seg.trimBefore + seg.len}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </Sequence>
    ))}
    <Captions />
    <Sequence durationInFrames={data.hookTitleFrames}>
      <HookTitle />
    </Sequence>
    <Sequence from={data.bodyFrames} durationInFrames={data.endCardFrames}>
      <EndCard />
    </Sequence>
  </AbsoluteFill>
);
