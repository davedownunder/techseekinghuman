import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { brand } from "./brand";

export const HookTitle: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const opacity = interpolate(frame, [0, 6, durationInFrames - 8, durationInFrames], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const y = interpolate(frame, [0, 8], [-30, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ alignItems: "center", top: 120, opacity }}>
      <div
        style={{
          transform: `translateY(${y}px)`,
          background: "rgba(8,8,26,0.82)",
          border: `2px solid rgba(141,205,255,0.35)`,
          borderRadius: 28,
          padding: "22px 36px 26px",
          textAlign: "center",
          boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
        }}
      >
        <div style={{ fontFamily: brand.mono, fontSize: 28, letterSpacing: 8, color: brand.dim, marginBottom: 14 }}>
          APPLE WATCH · HOME ASSISTANT
        </div>
        <div style={{ fontFamily: brand.headline, fontWeight: 800, fontSize: 66, lineHeight: 1.02, color: brand.text }}>
          <span style={{ color: brand.bracket }}>&lt; </span>
          <span style={{ color: brand.blue, textShadow: `0 0 28px rgba(141,205,255,0.7)` }}>CLAUDE</span>
          <span style={{ color: brand.bracket }}> &gt;</span>
          <br />
          RUNS MY HOME
          <br />
          FROM MY WRIST
        </div>
      </div>
    </AbsoluteFill>
  );
};
