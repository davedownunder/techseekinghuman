import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { brand } from "./brand";

const grid = `linear-gradient(rgba(141,205,255,0.06) 2px, transparent 2px), linear-gradient(90deg, rgba(141,205,255,0.06) 2px, transparent 2px)`;

export const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: "clamp" });
  const rise = interpolate(frame, [0, 12], [40, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        opacity: fade,
        background: `radial-gradient(circle at 70% 35%, rgba(150,80,255,0.45), transparent 55%), radial-gradient(circle at 20% 90%, rgba(3,169,244,0.25), transparent 50%), linear-gradient(${brand.navyDeep}, ${brand.navy})`,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <AbsoluteFill style={{ backgroundImage: grid, backgroundSize: "96px 96px" }} />
      <div style={{ transform: `translateY(${rise}px)`, textAlign: "center" }}>
        <div style={{ fontFamily: brand.headline, fontWeight: 800, fontSize: 150, color: brand.text, lineHeight: 1 }}>TECH</div>
        <div style={{ fontFamily: brand.mono, fontSize: 64, letterSpacing: 22, color: brand.blue, margin: "22px 0", textShadow: "0 0 24px rgba(141,205,255,0.6)" }}>
          &lt;SEEKING&gt;
        </div>
        <div style={{ fontFamily: brand.headline, fontWeight: 800, fontSize: 150, color: brand.text, lineHeight: 1 }}>HUMAN</div>
        <div style={{ marginTop: 90, fontFamily: brand.mono, fontSize: 36, letterSpacing: 10, color: brand.dim }}>
          SUBSCRIBE FOR MORE
        </div>
      </div>
    </AbsoluteFill>
  );
};
