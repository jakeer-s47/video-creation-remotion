import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { FONT_FAMILY } from "../lib/typography";

export const BigText: React.FC<{
  text: string;
  fontSize?: number;
  fontWeight?: number;
  color?: string;
  delay?: number;
  animation?: "spring" | "fade" | "slideUp" | "slam";
  style?: React.CSSProperties;
}> = ({
  text,
  fontSize = 72,
  fontWeight = 900,
  color = "#FFFFFF",
  delay = 0,
  animation = "spring",
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  let opacity = 1;
  let translateY = 0;
  let scale = 1;

  if (animation === "spring") {
    const progress = spring({
      frame: frame - delay,
      fps,
      config: { damping: 15, mass: 0.8 },
    });
    opacity = progress;
    translateY = interpolate(progress, [0, 1], [60, 0]);
  } else if (animation === "fade") {
    opacity = interpolate(frame, [delay, delay + 20], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (animation === "slideUp") {
    const progress = spring({
      frame: frame - delay,
      fps,
      config: { damping: 14, mass: 1 },
    });
    opacity = progress;
    translateY = interpolate(progress, [0, 1], [100, 0]);
  } else if (animation === "slam") {
    const progress = spring({
      frame: frame - delay,
      fps,
      config: { damping: 8, stiffness: 200 },
    });
    scale = interpolate(progress, [0, 1], [3, 1]);
    opacity = progress;
  }

  return (
    <div
      style={{
        fontFamily: FONT_FAMILY,
        fontSize,
        fontWeight,
        color,
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        textAlign: "center",
        ...style,
      }}
    >
      {text}
    </div>
  );
};
