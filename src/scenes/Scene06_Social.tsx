import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { Background } from "../components/Background";
import { COLORS } from "../lib/colors";
import { FONT_FAMILY } from "../lib/typography";

export const Scene06_Social: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftProgress = spring({ frame, fps, config: { damping: 14, mass: 1 } });
  const leftY = interpolate(leftProgress, [0, 1], [60, 0]);

  const rightProgress = spring({ frame: frame - 15, fps, config: { damping: 10, mass: 1.2 } });
  const rightScale = interpolate(rightProgress, [0, 1], [0.5, 1]);

  const features = ["<300ms Latency", "99.9% Uptime", "24/7 Support"];

  // Star rating animation
  const ratingProgress = spring({ frame: frame - 5, fps, config: { damping: 12, mass: 1 } });

  // Counter animation for review count
  const reviewCount = Math.round(
    interpolate(frame, [5, 55], [0, 523], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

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
        {/* Left: Rating & Reviews */}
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
          {/* Star rating */}
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 150,
              fontWeight: 900,
              color: COLORS.primary,
              opacity: ratingProgress,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            4.8/5
          </div>
          <div
            style={{
              display: "flex",
              gap: 8,
              marginBottom: 8,
            }}
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                style={{
                  fontSize: 40,
                  opacity: ratingProgress,
                  filter: star === 5 ? "grayscale(50%)" : "none",
                }}
              >
                {"\u2B50"}
              </span>
            ))}
          </div>
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 42,
              fontWeight: 600,
              color: COLORS.textGray,
            }}
          >
            {reviewCount.toLocaleString()} Reviews
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            width: 2,
            height: 200,
            background: `linear-gradient(180deg, transparent, ${COLORS.primary}, transparent)`,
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
              fontSize: 130,
              fontWeight: 900,
              color: COLORS.primary,
              letterSpacing: -2,
            }}
          >
            {"\u20B9"}500/mo
          </div>
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 30,
              fontWeight: 500,
              color: COLORS.accent,
              marginTop: 4,
            }}
          >
            14-Day Free Trial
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
                    background: COLORS.bgLightOrange,
                    border: "1px solid rgba(249, 115, 22, 0.2)",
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
