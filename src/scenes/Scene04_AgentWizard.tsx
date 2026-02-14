import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Sequence,
} from "remotion";
import { ScreenshotFrame } from "../components/ScreenshotFrame";
import { Background } from "../components/Background";
import { COLORS } from "../lib/colors";
import { FONT_FAMILY } from "../lib/typography";

const STEPS = [
  { number: 1, title: "Choose a\nTemplate", screenshot: "screenshots-zingaro/step1-template.png" },
  { number: 2, title: "Configure\nYour Agent", screenshot: "screenshots-zingaro/step2-config.png" },
  { number: 3, title: "Write Your\nPrompts", screenshot: "screenshots-zingaro/step3-prompts.png" },
  { number: 4, title: "Select Voice\n& Model", screenshot: "screenshots-zingaro/step4-voice.png" },
  { number: 5, title: "Publish &\nGo Live!", screenshot: "screenshots-zingaro/step5-publish.png" },
];

const STEP_DURATION = 70;
const STEP_GAP = 5;

const WizardStep: React.FC<{
  stepNumber: number;
  title: string;
  screenshot: string;
  isLast?: boolean;
}> = ({ stepNumber, title, screenshot, isLast }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeProgress = spring({ frame, fps, config: { damping: 12, mass: 0.8 } });
  const titleProgress = spring({ frame: frame - 8, fps, config: { damping: 14, mass: 0.8 } });
  const titleY = interpolate(titleProgress, [0, 1], [40, 0]);

  const checkScale = isLast
    ? spring({ frame: frame - 40, fps, config: { damping: 10, mass: 1 } })
    : 0;

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 40,
        padding: "0 60px",
      }}
    >
      {/* Left: Step info */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 16,
          flex: "0 0 420px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            opacity: badgeProgress,
            transform: `scale(${0.5 + badgeProgress * 0.5})`,
          }}
        >
          <div
            style={{
              width: 76,
              height: 76,
              borderRadius: 18,
              background: isLast ? COLORS.accent : COLORS.primary,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: FONT_FAMILY,
              fontSize: 36,
              fontWeight: 900,
              color: "#FFF",
            }}
          >
            {isLast ? "\u2713" : stepNumber}
          </div>
          <span
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 26,
              fontWeight: 600,
              color: COLORS.textGray,
              letterSpacing: 5,
              textTransform: "uppercase",
            }}
          >
            Step {stepNumber} of 5
          </span>
        </div>

        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 72,
            fontWeight: 900,
            color: COLORS.textDark,
            opacity: titleProgress,
            transform: `translateY(${titleY}px)`,
            lineHeight: 1.1,
            whiteSpace: "pre-line",
          }}
        >
          {title}
        </div>

        <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
          {[1, 2, 3, 4, 5].map((s) => (
            <div
              key={s}
              style={{
                width: s <= stepNumber ? 40 : 12,
                height: 12,
                borderRadius: 6,
                background: s <= stepNumber ? COLORS.primary : "#E0E0E0",
              }}
            />
          ))}
        </div>

        {isLast && (
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 28,
              fontWeight: 700,
              color: COLORS.accent,
              opacity: checkScale,
              transform: `scale(${checkScale})`,
              marginTop: 14,
              whiteSpace: "nowrap",
              letterSpacing: 1,
            }}
          >
            5 Minutes &bull; 30+ Languages &bull; Zero Code
          </div>
        )}
      </div>

      {/* Right: Screenshot — larger */}
      <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
        <ScreenshotFrame src={screenshot} delay={10} width={1000} />
      </div>
    </AbsoluteFill>
  );
};

export const Scene04_AgentWizard: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background variant="light" />
      {STEPS.map((step, i) => (
        <Sequence
          key={i}
          from={i * STEP_DURATION + i * STEP_GAP}
          durationInFrames={i === STEPS.length - 1 ? STEP_DURATION + 75 : STEP_DURATION}
        >
          <WizardStep
            stepNumber={step.number}
            title={step.title}
            screenshot={step.screenshot}
            isLast={i === STEPS.length - 1}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
