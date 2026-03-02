import { RemotionExample } from "./index";

export const metricCardCode = `import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

export const MyAnimation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ICON = "💰";
  const VALUE = 12400;
  const PREFIX = "$";
  const SUFFIX = "";
  const LABEL_TEXT = "Monthly Revenue";
  const TREND_TEXT = "+24%";
  const TREND_UP = true;
  const PRIMARY_COLOR = "#FFFFFF";
  const ACCENT_COLOR = "#3B82F6";
  const TREND_COLOR = TREND_UP ? "#22C55E" : "#EF4444";
  const CARD_BG = "rgba(30, 30, 30, 0.85)";

  const cardProgress = spring({ frame, fps, config: { damping: 14, stiffness: 100 } });
  const cardScale = interpolate(cardProgress, [0, 1], [0.8, 1]);
  const cardOpacity = interpolate(cardProgress, [0, 0.3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const countProgress = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 15, stiffness: 80 },
  });
  const displayValue = Math.round(interpolate(countProgress, [0, 1], [0, VALUE]));

  const trendProgress = spring({
    frame: Math.max(0, frame - 30),
    fps,
    config: { damping: 12 },
  });
  const trendX = interpolate(trendProgress, [0, 1], [-20, 0]);
  const trendOpacity = interpolate(trendProgress, [0, 0.5], [0, 1], {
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
          padding: "32px 48px",
          borderRadius: 20,
          background: CARD_BG,
          backdropFilter: "blur(8px)",
          transform: \`scale(\${cardScale})\`,
          opacity: cardOpacity,
          fontFamily: "Inter, sans-serif",
          boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
        }}
      >
        <div style={{ fontSize: 40 }}>{ICON}</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
          <div
            style={{
              fontSize: 56,
              fontWeight: 800,
              color: PRIMARY_COLOR,
            }}
          >
            {PREFIX}{displayValue.toLocaleString()}{SUFFIX}
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: TREND_COLOR,
              transform: \`translateX(\${trendX}px)\`,
              opacity: trendOpacity,
            }}
          >
            {TREND_UP ? "↑" : "↓"} {TREND_TEXT}
          </div>
        </div>
        <div
          style={{
            fontSize: 18,
            fontWeight: 500,
            color: ACCENT_COLOR,
            letterSpacing: 1,
          }}
        >
          {LABEL_TEXT}
        </div>
      </div>
    </AbsoluteFill>
  );
};`;

export const metricCardExample: RemotionExample = {
  id: "metric-card",
  name: "Metric Card",
  description:
    "Single metric card with icon, animated count-up value, trend arrow, and label",
  category: "Charts",
  durationInFrames: 90,
  fps: 30,
  code: metricCardCode,
};
