import { RemotionExample } from "./index";

export const statCounterCode = `import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

export const MyAnimation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const TARGET_NUMBER = 3000;
  const PREFIX = "$";
  const LABEL_TEXT = "Monthly Revenue";
  const PRIMARY_COLOR = "#FFFFFF";
  const ACCENT_COLOR = "#3B82F6";

  const progress = spring({ frame, fps, config: { damping: 15, stiffness: 80 } });
  const displayNumber = Math.round(interpolate(progress, [0, 1], [0, TARGET_NUMBER]));

  const labelOpacity = interpolate(frame, [15, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const containerScale = interpolate(progress, [0, 0.5], [0.9, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
          transform: \`scale(\${containerScale})\`,
        }}
      >
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            fontFamily: "Inter, sans-serif",
            color: PRIMARY_COLOR,
            textShadow: "0 2px 12px rgba(0,0,0,0.5)",
          }}
        >
          {PREFIX}{displayNumber.toLocaleString()}
        </div>
        <div
          style={{
            fontSize: 22,
            fontWeight: 500,
            fontFamily: "Inter, sans-serif",
            color: ACCENT_COLOR,
            opacity: labelOpacity,
            textShadow: "0 1px 8px rgba(0,0,0,0.4)",
          }}
        >
          {LABEL_TEXT}
        </div>
      </div>
    </AbsoluteFill>
  );
};`;

export const statCounterExample: RemotionExample = {
  id: "stat-counter",
  name: "Stat Counter",
  description:
    "Animated number counting up to $3,000 with spring physics and label fade-in",
  category: "Charts",
  durationInFrames: 90,
  fps: 30,
  code: statCounterCode,
};
