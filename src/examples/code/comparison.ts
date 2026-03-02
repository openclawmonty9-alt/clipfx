import { RemotionExample } from "./index";

export const comparisonCode = `import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

export const MyAnimation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const LEFT_LABEL = "Before";
  const LEFT_VALUE = "$1,200/mo";
  const RIGHT_LABEL = "After";
  const RIGHT_VALUE = "$8,500/mo";
  const LEFT_COLOR = "#EF4444";
  const RIGHT_COLOR = "#22C55E";
  const TEXT_COLOR = "#FFFFFF";

  const leftProgress = spring({ frame, fps, config: { damping: 12 } });
  const rightProgress = spring({
    frame: Math.max(0, frame - 15),
    fps,
    config: { damping: 12 },
  });
  const vsProgress = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 10, stiffness: 120 },
  });

  const leftX = interpolate(leftProgress, [0, 1], [-200, 0]);
  const leftOpacity = interpolate(leftProgress, [0, 0.5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rightX = interpolate(rightProgress, [0, 1], [200, 0]);
  const rightOpacity = interpolate(rightProgress, [0, 0.5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const vsScale = interpolate(vsProgress, [0, 1], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 40,
          fontFamily: "Inter, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            transform: \`translateX(\${leftX}px)\`,
            opacity: leftOpacity,
          }}
        >
          <div
            style={{
              fontSize: 18,
              fontWeight: 600,
              color: LEFT_COLOR,
              textTransform: "uppercase",
              letterSpacing: 2,
              textShadow: "0 1px 6px rgba(0,0,0,0.4)",
            }}
          >
            {LEFT_LABEL}
          </div>
          <div
            style={{
              fontSize: 48,
              fontWeight: 800,
              color: TEXT_COLOR,
              textShadow: "0 2px 10px rgba(0,0,0,0.5)",
            }}
          >
            {LEFT_VALUE}
          </div>
        </div>

        <div
          style={{
            fontSize: 28,
            fontWeight: 900,
            color: TEXT_COLOR,
            transform: \`scale(\${vsScale})\`,
            textShadow: "0 2px 10px rgba(0,0,0,0.5)",
            background: "rgba(255,255,255,0.1)",
            borderRadius: 50,
            width: 56,
            height: 56,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          VS
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            transform: \`translateX(\${rightX}px)\`,
            opacity: rightOpacity,
          }}
        >
          <div
            style={{
              fontSize: 18,
              fontWeight: 600,
              color: RIGHT_COLOR,
              textTransform: "uppercase",
              letterSpacing: 2,
              textShadow: "0 1px 6px rgba(0,0,0,0.4)",
            }}
          >
            {RIGHT_LABEL}
          </div>
          <div
            style={{
              fontSize: 48,
              fontWeight: 800,
              color: TEXT_COLOR,
              textShadow: "0 2px 10px rgba(0,0,0,0.5)",
            }}
          >
            {RIGHT_VALUE}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};`;

export const comparisonExample: RemotionExample = {
  id: "comparison",
  name: "Before vs After Comparison",
  description:
    "Side-by-side comparison with panels sliding in from opposite sides and a VS badge",
  category: "Animation",
  durationInFrames: 90,
  fps: 30,
  code: comparisonCode,
};
