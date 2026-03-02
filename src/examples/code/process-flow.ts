import { RemotionExample } from "./index";

export const processFlowCode = `import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

export const MyAnimation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  const STEPS = [
    { num: 1, label: "Research" },
    { num: 2, label: "Plan" },
    { num: 3, label: "Execute" },
  ];
  const STAGGER = 25;
  const CIRCLE_SIZE = 56;
  const PRIMARY_COLOR = "#3B82F6";
  const TEXT_COLOR = "#FFFFFF";
  const LINE_COLOR = "rgba(255,255,255,0.3)";

  const stepWidth = Math.round(width * 0.7) / STEPS.length;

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
          alignItems: "flex-start",
          justifyContent: "center",
          gap: 0,
          position: "relative",
          fontFamily: "Inter, sans-serif",
        }}
      >
        {STEPS.map((step, i) => {
          const stepProgress = spring({
            frame: Math.max(0, frame - i * STAGGER),
            fps,
            config: { damping: 12 },
          });
          const scale = interpolate(stepProgress, [0, 1], [0, 1]);
          const opacity = interpolate(stepProgress, [0, 0.5], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const labelOpacity = interpolate(
            stepProgress,
            [0.3, 1],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );

          const lineProgress =
            i < STEPS.length - 1
              ? interpolate(
                  frame,
                  [i * STAGGER + 10, (i + 1) * STAGGER],
                  [0, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                )
              : 0;

          return (
            <div
              key={step.num}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                width: stepWidth,
                position: "relative",
              }}
            >
              <div
                style={{
                  width: CIRCLE_SIZE,
                  height: CIRCLE_SIZE,
                  borderRadius: "50%",
                  background: PRIMARY_COLOR,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 24,
                  fontWeight: 700,
                  color: TEXT_COLOR,
                  transform: \`scale(\${scale})\`,
                  opacity,
                  boxShadow: "0 4px 12px rgba(59,130,246,0.4)",
                }}
              >
                {step.num}
              </div>
              <div
                style={{
                  marginTop: 12,
                  fontSize: 18,
                  fontWeight: 600,
                  color: TEXT_COLOR,
                  opacity: labelOpacity,
                  textShadow: "0 1px 6px rgba(0,0,0,0.4)",
                }}
              >
                {step.label}
              </div>
              {i < STEPS.length - 1 && (
                <div
                  style={{
                    position: "absolute",
                    top: CIRCLE_SIZE / 2 - 1,
                    left: "50%",
                    width: \`\${lineProgress * 100}%\`,
                    height: 2,
                    background: LINE_COLOR,
                    marginLeft: CIRCLE_SIZE / 2 + 8,
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};`;

export const processFlowExample: RemotionExample = {
  id: "process-flow",
  name: "3-Step Process Flow",
  description:
    "Sequential step reveal with numbered circles, labels, and connecting lines",
  category: "Animation",
  durationInFrames: 120,
  fps: 30,
  code: processFlowCode,
};
