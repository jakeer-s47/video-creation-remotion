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
          src={staticFile("logo.png")}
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
            color: COLORS.dinobotRed,
            opacity: nameProgress,
            transform: `translateY(${nameY}px)`,
            letterSpacing: -3,
          }}
        >
          Dinobot.ai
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
          Your OpenClaw Ready for You
        </div>

        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 34,
            fontWeight: 600,
            color: COLORS.textGray,
            opacity: subtitleOpacity,
            marginTop: 20,
            padding: "12px 30px",
            borderRadius: 40,
            background: COLORS.bgLightGreen,
            border: "1px solid rgba(76, 175, 80, 0.2)",
          }}
        >
          Managed OpenClaw AI Hosting
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
