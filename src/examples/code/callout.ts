import { RemotionExample } from "./index";

export const calloutCode = `import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

export const MyAnimation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const CALLOUT_TEXT = "Revenue grew 340% in just 12 months";
  const ACCENT_COLOR = "#F59E0B";
  const TEXT_COLOR = "#FFFFFF";
  const CARD_BG = "rgba(30, 30, 30, 0.85)";

  const containerProgress = spring({ frame, fps, config: { damping: 14, stiffness: 100 } });
  const containerScale = interpolate(containerProgress, [0, 1], [0.95, 1]);
  const containerOpacity = interpolate(containerProgress, [0, 0.3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const accentWidth = interpolate(frame, [5, 25], [0, 4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const words = CALLOUT_TEXT.split(" ");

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
          maxWidth: 600,
          padding: "32px 40px",
          borderRadius: 16,
          background: CARD_BG,
          backdropFilter: "blur(8px)",
          transform: \`scale(\${containerScale})\`,
          opacity: containerOpacity,
          fontFamily: "Inter, sans-serif",
          boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: accentWidth,
            background: ACCENT_COLOR,
            borderRadius: "16px 0 0 16px",
          }}
        />
        <div
          style={{
            fontSize: 36,
            fontWeight: 700,
            color: TEXT_COLOR,
            lineHeight: 1.3,
            display: "flex",
            flexWrap: "wrap",
            gap: "0 8px",
          }}
        >
          {words.map((word, i) => {
            const wordDelay = 8 + i * 3;
            const wordOpacity = interpolate(frame, [wordDelay, wordDelay + 8], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const wordY = interpolate(frame, [wordDelay, wordDelay + 8], [8, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <span
                key={i}
                style={{
                  opacity: wordOpacity,
                  transform: \`translateY(\${wordY}px)\`,
                  display: "inline-block",
                }}
              >
                {word}
              </span>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};`;

export const calloutExample: RemotionExample = {
  id: "callout",
  name: "Callout Quote",
  description:
    "Highlighted callout with word-by-word reveal, accent bar, and glassmorphism card",
  category: "Text",
  durationInFrames: 90,
  fps: 30,
  code: calloutCode,
};
