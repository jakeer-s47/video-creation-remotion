import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { COLORS } from "../lib/colors";

export const Background: React.FC<{
  variant?: "light" | "subtle";
}> = ({ variant = "light" }) => {
  const frame = useCurrentFrame();

  if (variant === "subtle") {
    const glowX = interpolate(frame, [0, 200], [60, 80], {
      extrapolateRight: "clamp",
    });
    return (
      <AbsoluteFill style={{ backgroundColor: COLORS.bgLight, overflow: "hidden" }}>
        {/* Subtle orange glow in corner */}
        <div
          style={{
            position: "absolute",
            width: 800,
            height: 800,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(249, 115, 22, 0.06) 0%, transparent 70%)`,
            right: -200,
            top: -200,
            filter: "blur(60px)",
          }}
        />
        {/* Subtle amber glow */}
        <div
          style={{
            position: "absolute",
            width: 600,
            height: 600,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(245, 158, 11, 0.05) 0%, transparent 70%)`,
            left: `${glowX - 40}%`,
            bottom: -150,
            filter: "blur(50px)",
          }}
        />
      </AbsoluteFill>
    );
  }

  // Default light
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgLight, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          width: 1200,
          height: 1200,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.bgLightOrange} 0%, transparent 60%)`,
          right: -300,
          top: -300,
          filter: "blur(60px)",
          opacity: 0.4,
        }}
      />
    </AbsoluteFill>
  );
};
