import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { Background } from "../components/Background";
import { FeatureCard } from "../components/FeatureCard";
import { COLORS } from "../lib/colors";
import { FONT_FAMILY } from "../lib/typography";

const FEATURES = [
  "Inbound Calls",
  "Outbound Campaigns",
  "30+ Languages",
  "Lead Qualification",
  "Appointment Booking",
  "WhatsApp & Web",
  "Real-time Analytics",
  "Human Handoff",
  "Payment Collection",
  "CRM Integration",
  "Voice Cloning",
  "Call Recording",
];

export const Scene05_Features: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleProgress = spring({ frame, fps, config: { damping: 14, mass: 1 } });
  const titleY = interpolate(titleProgress, [0, 1], [60, 0]);

  // Highlight sweep
  const sweepX = interpolate(frame, [60, 120], [-200, 2000], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <Background variant="subtle" />
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 24,
        }}
      >
        {/* Title */}
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 82,
            fontWeight: 900,
            color: COLORS.textDark,
            opacity: titleProgress,
            transform: `translateY(${titleY}px)`,
            letterSpacing: -1,
          }}
        >
          What Your Voice Agent Can Do
        </div>

        {/* Feature grid */}
        <div
          style={{
            position: "relative",
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 20,
            padding: "0 60px",
          }}
        >
          {FEATURES.map((feature, i) => (
            <FeatureCard key={feature} label={feature} index={i} delay={15 + i * 5} />
          ))}

          {/* Sweep highlight */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: sweepX,
              width: 200,
              height: "100%",
              background: "linear-gradient(90deg, transparent, rgba(249,115,22,0.06), transparent)",
              pointerEvents: "none",
            }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
