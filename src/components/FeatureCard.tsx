import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";
import { COLORS } from "../lib/colors";
import { FONT_FAMILY } from "../lib/typography";

const FEATURE_ICONS: Record<string, string> = {
  // Zingaro voice agent features
  "Inbound Calls": "\uD83D\uDCDE",
  "Outbound Campaigns": "\uD83D\uDCE2",
  "30+ Languages": "\uD83C\uDF10",
  "Emotion Detection": "\uD83E\uDDE0",
  "CRM Integration": "\uD83D\uDCCA",
  "WhatsApp & Web": "\uD83D\uDCAC",
  "Real-time Analytics": "\uD83D\uDCC8",
  "Human Handoff": "\uD83E\uDD1D",
  // Additional agent capabilities
  "Lead Qualification": "\uD83C\uDFAF",
  "Appointment Booking": "\uD83D\uDCC5",
  "Payment Collection": "\uD83D\uDCB3",
  "Survey & Feedback": "\uD83D\uDCDD",
  "Order Tracking": "\uD83D\uDCE6",
  "FAQ & Support": "\u2753",
  "Voice Cloning": "\uD83C\uDFA4",
  "Call Recording": "\uD83D\uDD34",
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
        background: isEven ? COLORS.bgLightOrange : COLORS.bgLightAmber,
        borderRadius: 16,
        padding: "28px 24px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        width: 340,
        height: 180,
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
