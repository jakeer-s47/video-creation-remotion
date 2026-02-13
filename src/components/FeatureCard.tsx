import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";
import { COLORS } from "../lib/colors";
import { FONT_FAMILY } from "../lib/typography";

const FEATURE_ICONS: Record<string, string> = {
  "Workflow Automation": "\u2699\uFE0F",
  "Code & Dev Tools": "\uD83D\uDCBB",
  "Browser Control": "\uD83C\uDF10",
  "File Management": "\uD83D\uDCC1",
  "Smart Home": "\uD83C\uDFE0",
  "API Integration": "\uD83D\uDD17",
  "Content Creation": "\u270D\uFE0F",
  "Personal Assistant": "\uD83E\uDD16",
};

export const FeatureCard: React.FC<{
  label: string;
  index: number;
  delay?: number;
}> = ({ label, index, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, mass: 0.6 },
  });

  const isEven = index % 2 === 0;

  return (
    <div
      style={{
        opacity: progress,
        transform: `translateY(${(1 - progress) * 40}px) scale(${0.8 + progress * 0.2})`,
        background: isEven ? COLORS.bgLightGreen : COLORS.bgLightRed,
        borderRadius: 16,
        padding: "28px 24px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        width: 340,
        height: 210,
      }}
    >
      <span style={{ fontSize: 62 }}>{FEATURE_ICONS[label] || "\u2728"}</span>
      <span
        style={{
          fontFamily: FONT_FAMILY,
          fontSize: 30,
          fontWeight: 600,
          color: COLORS.textDark,
          textAlign: "center",
        }}
      >
        {label}
      </span>
    </div>
  );
};
