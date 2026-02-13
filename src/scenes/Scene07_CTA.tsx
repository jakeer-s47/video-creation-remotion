import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Img, staticFile } from "remotion";
import { Background } from "../components/Background";
import { COLORS } from "../lib/colors";
import { FONT_FAMILY } from "../lib/typography";

export const Scene07_CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoProgress = spring({ frame, fps, config: { damping: 14, mass: 1.2 } });
  const logoScale = interpolate(logoProgress, [0, 1], [0.3, 1]);

  const textOpacity = interpolate(frame, [15, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const btnOpacity = interpolate(frame, [25, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const btnY = interpolate(frame, [25, 40], [20, 0], {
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
        {/* Logo */}
        <Img
          src={staticFile("logo.png")}
          style={{
            width: 200,
            height: 200,
            opacity: logoProgress,
            transform: `scale(${logoScale})`,
            objectFit: "contain",
            marginBottom: 16,
          }}
        />

        {/* Brand name */}
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 130,
            fontWeight: 900,
            color: COLORS.dinobotRed,
            opacity: logoProgress,
            transform: `scale(${logoScale})`,
            letterSpacing: -2,
          }}
        >
          dinobot.ai
        </div>

        {/* Tagline */}
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 46,
            fontWeight: 500,
            color: COLORS.textGray,
            opacity: textOpacity,
            marginTop: 16,
          }}
        >
          Your OpenClaw Ready for You
        </div>

        {/* CTA Button */}
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 34,
            fontWeight: 700,
            color: "#FFF",
            opacity: btnOpacity,
            transform: `translateY(${btnY}px)`,
            marginTop: 30,
            padding: "20px 60px",
            borderRadius: 14,
            background: COLORS.dinobotRed,
            boxShadow: "0 8px 30px rgba(229, 57, 53, 0.3)",
          }}
        >
          Visit Our Booth
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
