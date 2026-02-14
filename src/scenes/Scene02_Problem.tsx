import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { Background } from "../components/Background";
import { BigText } from "../components/BigText";
import { COLORS } from "../lib/colors";
import { FONT_FAMILY } from "../lib/typography";

const PAIN_POINTS = [
  "Expensive call centers...",
  "Long setup times...",
  "Language barriers...",
];

export const Scene02_Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <Background variant="light" />
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 20,
        }}
      >
        {PAIN_POINTS.map((text, i) => {
          const entryDelay = i * 15;
          const entryProgress = spring({
            frame: frame - entryDelay,
            fps,
            config: { damping: 14, mass: 0.8 },
          });
          const slideX = interpolate(entryProgress, [0, 1], [-120, 0]);

          const strikeDelay = entryDelay + 25;
          const strikeWidth = interpolate(frame, [strikeDelay, strikeDelay + 15], [0, 100], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={i}
              style={{
                position: "relative",
                fontFamily: FONT_FAMILY,
                fontSize: 80,
                fontWeight: 600,
                color: COLORS.textGray,
                opacity: entryProgress,
                transform: `translateX(${slideX}px)`,
              }}
            >
              {text}
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: -4,
                  height: 6,
                  width: `${strikeWidth}%`,
                  background: COLORS.primary,
                  borderRadius: 3,
                }}
              />
            </div>
          );
        })}

        <div style={{ marginTop: 40 }}>
          <BigText
            text="NO MORE."
            fontSize={180}
            fontWeight={900}
            color={COLORS.primary}
            delay={70}
            animation="slam"
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
