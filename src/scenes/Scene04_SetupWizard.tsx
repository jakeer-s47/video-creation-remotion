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
  { number: 1, title: "Create Your Bot", screenshot: "screenshots/step1-create-bot.png" },
  { number: 2, title: "Watch It Deploy", screenshot: "screenshots/step2-deploy.png" },
  { number: 3, title: "Connect Your Bot", screenshot: "screenshots/step3-pair.png" },
  { number: 4, title: "You're All Set!", screenshot: "screenshots/step4-done.png" },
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
        gap: 60,
        padding: "0 100px",
      }}
    >
      {/* Left: Step info */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 16,
          flex: 1,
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
              background: isLast ? COLORS.successGreen : COLORS.dinobotRed,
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
            Step {stepNumber} of 4
          </span>
        </div>

        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 80,
            fontWeight: 900,
            color: COLORS.textDark,
            opacity: titleProgress,
            transform: `translateY(${titleY}px)`,
            lineHeight: 1.1,
          }}
        >
          {title}
        </div>

        <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              style={{
                width: s <= stepNumber ? 48 : 14,
                height: 14,
                borderRadius: 7,
                background: s <= stepNumber ? COLORS.dinobotRed : "#E0E0E0",
              }}
            />
          ))}
        </div>

        {isLast && (
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 40,
              fontWeight: 700,
              color: COLORS.successGreen,
              opacity: checkScale,
              transform: `scale(${checkScale})`,
              marginTop: 14,
            }}
          >
            30 Seconds. Zero Docker. Zero CLI.
          </div>
        )}
      </div>

      {/* Right: Screenshot */}
      <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
        <ScreenshotFrame src={screenshot} delay={10} width={800} />
      </div>
    </AbsoluteFill>
  );
};

export const Scene04_SetupWizard: React.FC = () => {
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
