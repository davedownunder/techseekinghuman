import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import data from "./data.json";
import { brand } from "./brand";

const outline = "0 0 2px #000, 0 0 2px #000, 0 4px 14px rgba(0,0,0,0.85)";

export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const page = data.captions.find((p) => frame >= p.start && frame < p.end);
  if (!page || frame >= data.bodyFrames) return null;
  const isClaude = page.speaker === "claude";
  const accent = isClaude ? brand.claude : brand.blue;
  const pop = interpolate(frame - page.start, [0, 4], [0.92, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", top: 1120 }}>
      {isClaude && (
        <div
          style={{
            fontFamily: brand.mono,
            fontSize: 30,
            letterSpacing: 8,
            color: brand.navyDeep,
            background: brand.claude,
            padding: "6px 18px",
            borderRadius: 10,
            marginBottom: 18,
            fontWeight: 700,
          }}
        >
          CLAUDE
        </div>
      )}
      <div
        style={{
          transform: `scale(${pop})`,
          maxWidth: 900,
          textAlign: "center",
          fontFamily: brand.headline,
          fontWeight: 800,
          fontSize: 76,
          lineHeight: 1.12,
          textTransform: "uppercase",
          WebkitTextStroke: "10px #000",
          paintOrder: "stroke fill",
          textShadow: outline,
        }}
      >
        {page.words.map((w, i) => {
          const active = frame >= w.start && frame < w.end;
          const spoken = frame >= w.start;
          return (
            <span key={i} style={{ color: active ? accent : spoken ? brand.text : "rgba(245,245,255,0.75)" }}>
              {w.text}
              {i < page.words.length - 1 ? " " : ""}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
