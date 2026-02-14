import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Img, staticFile } from "remotion";
import { Background } from "../components/Background";
import { COLORS } from "../lib/colors";
import { FONT_FAMILY } from "../lib/typography";

export const Scene03_Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoProgress = spring({ frame, fps, config: { damping: 12, mass: 2 } });
  const logoScale = interpolate(logoProgress, [0, 1], [0.3, 1]);

  const nameProgress = spring({ frame: frame - 15, fps, config: { damping: 14, mass: 1 } });
  const nameY = interpolate(nameProgress, [0, 1], [50, 0]);

  const taglineOpacity = interpolate(frame, [45, 65], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const taglineY = interpolate(frame, [45, 65], [25, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subtitleOpacity = interpolate(frame, [70, 90], [0, 1], {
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
        <Img
          src={staticFile("zingaro-logo.png")}
          style={{
            width: 250,
            height: 250,
            opacity: logoProgress,
            transform: `scale(${logoScale})`,
            objectFit: "contain",
            marginBottom: 16,
          }}
        />

        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 160,
            fontWeight: 900,
            color: COLORS.primary,
            opacity: nameProgress,
            transform: `translateY(${nameY}px)`,
            letterSpacing: -3,
          }}
        >
          Zingaro.ai
        </div>

        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 56,
            fontWeight: 500,
            color: COLORS.textDark,
            opacity: taglineOpacity,
            transform: `translateY(${taglineY}px)`,
            marginTop: 16,
          }}
        >
          Your AI Voice Agent, Ready in 5 Minutes
        </div>

        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 34,
            fontWeight: 700,
            color: COLORS.primary,
            opacity: subtitleOpacity,
            marginTop: 20,
            padding: "14px 36px",
            borderRadius: 40,
            background: COLORS.bgLightOrange,
            border: "2px solid rgba(249, 115, 22, 0.35)",
          }}
        >
          Conversational AI Voice Agents Platform
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
