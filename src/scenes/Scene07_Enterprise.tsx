import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { Background } from "../components/Background";
import { COLORS } from "../lib/colors";
import { FONT_FAMILY } from "../lib/typography";

const ENTERPRISE_FEATURES = [
  { icon: "\uD83D\uDD12", title: "SOC 2 Compliant", desc: "Enterprise-grade security" },
  { icon: "\uD83D\uDD10", title: "End-to-End Encryption", desc: "Your data stays private" },
  { icon: "\uD83C\uDFE2", title: "On-Premise Deployment", desc: "Run on your infrastructure" },
  { icon: "\uD83D\uDD27", title: "Custom Integrations", desc: "Connect any system" },
];

export const Scene07_Enterprise: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleProgress = spring({ frame, fps, config: { damping: 14, mass: 1 } });
  const titleY = interpolate(titleProgress, [0, 1], [60, 0]);

  return (
    <AbsoluteFill>
      <Background variant="subtle" />
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 50,
        }}
      >
        {/* Title */}
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 90,
            fontWeight: 900,
            color: COLORS.textDark,
            opacity: titleProgress,
            transform: `translateY(${titleY}px)`,
            letterSpacing: -1,
          }}
        >
          Enterprise Ready
        </div>

        {/* 2x2 grid of enterprise badges */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 32,
            padding: "0 200px",
          }}
        >
          {ENTERPRISE_FEATURES.map((feat, i) => {
            const cardProgress = spring({
              frame: frame - (15 + i * 8),
              fps,
              config: { damping: 14, mass: 0.8 },
            });
            const cardY = interpolate(cardProgress, [0, 1], [40, 0]);

            return (
              <div
                key={feat.title}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  padding: "32px 36px",
                  borderRadius: 20,
                  background: COLORS.bgLightOrange,
                  border: "1px solid rgba(249, 115, 22, 0.15)",
                  opacity: cardProgress,
                  transform: `translateY(${cardY}px)`,
                }}
              >
                <span style={{ fontSize: 56 }}>{feat.icon}</span>
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <div
                    style={{
                      fontFamily: FONT_FAMILY,
                      fontSize: 32,
                      fontWeight: 700,
                      color: COLORS.textDark,
                    }}
                  >
                    {feat.title}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_FAMILY,
                      fontSize: 22,
                      fontWeight: 500,
                      color: COLORS.textGray,
                    }}
                  >
                    {feat.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
