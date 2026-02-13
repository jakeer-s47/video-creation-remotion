import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { FONT_FAMILY } from "../lib/typography";

export const StatsCounter: React.FC<{
  target: number;
  suffix?: string;
  prefix?: string;
  color?: string;
  fontSize?: number;
  startFrame?: number;
  duration?: number;
}> = ({
  target,
  suffix = "",
  prefix = "",
  color = "#FFFFFF",
  fontSize = 96,
  startFrame = 0,
  duration = 60,
}) => {
  const frame = useCurrentFrame();

  const value = Math.round(
    interpolate(frame, [startFrame, startFrame + duration], [0, target], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <span
      style={{
        fontFamily: FONT_FAMILY,
        fontSize,
        fontWeight: 900,
        color,
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {prefix}
      {value.toLocaleString()}
      {suffix}
    </span>
  );
};
