import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_FAMILY } from "../../lib/typography";
import { loadSatoshiFonts } from "../../lib/fonts";

loadSatoshiFonts();

export const WA_Scene00_Intro: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Top label */}
      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontSize: 24,
          fontWeight: 600,
          color: "#999999",
          letterSpacing: 8,
          textTransform: "uppercase",
          marginBottom: 44,
        }}
      >
        PRODUCT WALKTHROUGH
      </div>

      {/* Logo placeholder */}
      <div
        style={{
          width: 140,
          height: 140,
          borderRadius: 28,
          backgroundColor: "#111111",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 48,
        }}
      >
        <span
          style={{
            fontSize: 64,
            fontWeight: 900,
            color: "#FFFFFF",
            fontFamily: FONT_FAMILY,
          }}
        >
          Z
        </span>
      </div>

      {/* ZINGARO AI */}
      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontSize: 64,
          fontWeight: 900,
          color: "#111111",
          textAlign: "center",
          letterSpacing: 8,
          marginBottom: 24,
        }}
      >
        ZINGARO AI
      </div>

      {/* Title */}
      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontSize: 110,
          fontWeight: 900,
          color: "#111111",
          textAlign: "center",
          lineHeight: 1.05,
          letterSpacing: -3,
          marginBottom: 48,
        }}
      >
        How to Set Up WhatsApp
      </div>

      {/* Subtitle */}
      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontSize: 36,
          fontWeight: 500,
          color: "#888888",
          textAlign: "center",
          maxWidth: 1000,
          lineHeight: 1.6,
        }}
      >
        Connect your WhatsApp Business number and let AI handle
        <br />
        your customer conversations 24/7
      </div>

      {/* Bottom line */}
      <div
        style={{
          position: "absolute",
          bottom: 70,
          width: 180,
          height: 4,
          borderRadius: 2,
          backgroundColor: "#111111",
        }}
      />
    </AbsoluteFill>
  );
};
