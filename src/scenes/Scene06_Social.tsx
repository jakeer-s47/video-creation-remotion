import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { Background } from "../components/Background";
import { StatsCounter } from "../components/StatsCounter";
import { COLORS } from "../lib/colors";
import { FONT_FAMILY } from "../lib/typography";

export const Scene06_Social: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftProgress = spring({ frame, fps, config: { damping: 14, mass: 1 } });
  const leftY = interpolate(leftProgress, [0, 1], [60, 0]);

  const rightProgress = spring({ frame: frame - 15, fps, config: { damping: 10, mass: 1.2 } });
  const rightScale = interpolate(rightProgress, [0, 1], [0.5, 1]);

  const features = ["24/7 Uptime", "Auto Updates", "Private Instances"];

  return (
    <AbsoluteFill>
      <Background variant="light" />
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 0,
        }}
      >
        {/* Left: Waitlist counter */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            opacity: leftProgress,
            transform: `translateY(${leftY}px)`,
          }}
        >
          <StatsCounter
            target={2100}
            suffix="+"
            color={COLORS.successGreen}
            fontSize={150}
            startFrame={5}
            duration={50}
          />
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 42,
              fontWeight: 600,
              color: COLORS.textGray,
            }}
          >
            On the Waitlist
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            width: 2,
            height: 200,
            background: `linear-gradient(180deg, transparent, ${COLORS.dinobotRed}, transparent)`,
            opacity: interpolate(frame, [10, 30], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        />

        {/* Right: Pricing */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            opacity: rightProgress,
            transform: `scale(${rightScale})`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 38,
              fontWeight: 500,
              color: COLORS.textGray,
            }}
          >
            Starting at
          </div>
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 140,
              fontWeight: 900,
              color: COLORS.dinobotRed,
              letterSpacing: -2,
            }}
          >
            $9/mo
          </div>

          {/* Feature pills */}
          <div style={{ display: "flex", gap: 12, marginTop: 10 }}>
            {features.map((feat, i) => {
              const featOpacity = interpolate(frame, [35 + i * 8, 45 + i * 8], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <div
                  key={feat}
                  style={{
                    fontFamily: FONT_FAMILY,
                    fontSize: 24,
                    fontWeight: 600,
                    color: COLORS.textDark,
                    opacity: featOpacity,
                    padding: "10px 24px",
                    borderRadius: 20,
                    background: COLORS.bgLightGreen,
                    border: "1px solid rgba(76, 175, 80, 0.2)",
                  }}
                >
                  {feat}
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
