import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { Background } from "../components/Background";
import { COLORS } from "../lib/colors";
import { FONT_FAMILY } from "../lib/typography";

export const Scene01_Opener: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const line1Progress = spring({ frame, fps, config: { damping: 14, mass: 1 } });
  const line1Y = interpolate(line1Progress, [0, 1], [80, 0]);

  const line2Progress = spring({ frame: frame - 12, fps, config: { damping: 14, mass: 1 } });
  const line2Y = interpolate(line2Progress, [0, 1], [60, 0]);

  const line3Progress = spring({ frame: frame - 24, fps, config: { damping: 14, mass: 1 } });
  const line3Y = interpolate(line3Progress, [0, 1], [40, 0]);

  const lineWidth = interpolate(frame, [30, 60], [0, 400], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const presentsOpacity = interpolate(frame, [60, 80], [0, 1], {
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
          gap: 0,
        }}
      >
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 38,
            fontWeight: 600,
            color: COLORS.primary,
            letterSpacing: 10,
            textTransform: "uppercase",
            opacity: line1Progress,
            transform: `translateY(${line1Y}px)`,
            marginBottom: 12,
          }}
        >
          India&apos;s #1 AI Voice Platform
        </div>

        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 130,
            fontWeight: 900,
            color: COLORS.textDark,
            opacity: line2Progress,
            transform: `translateY(${line2Y}px)`,
            letterSpacing: -2,
          }}
        >
          Zingaro.ai
        </div>

        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 54,
            fontWeight: 600,
            color: COLORS.textDark,
            opacity: line3Progress,
            transform: `translateY(${line3Y}px)`,
            marginTop: 10,
          }}
        >
          Build Voice Agents in Minutes
        </div>

        <div
          style={{
            width: lineWidth,
            height: 4,
            background: COLORS.primary,
            borderRadius: 2,
            marginTop: 36,
            marginBottom: 36,
          }}
        />

        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 40,
            fontWeight: 700,
            color: COLORS.primary,
            letterSpacing: 14,
            textTransform: "uppercase",
            opacity: presentsOpacity,
          }}
        >
          Conversational AI
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
