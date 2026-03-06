import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_FAMILY, TYPE } from "../../lib/typography";
import { loadSatoshiFonts } from "../../lib/fonts";

loadSatoshiFonts();

export const WA_Scene07_CTA: React.FC = () => {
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
      {/* Logo */}
      <div
        style={{
          width: 100,
          height: 100,
          borderRadius: 20,
          backgroundColor: "#111111",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 40,
        }}
      >
        <span style={{ fontSize: 48, fontWeight: 900, color: "#FFFFFF", fontFamily: FONT_FAMILY }}>Z</span>
      </div>

      <div style={{ ...TYPE.displayMD, color: "#111111", textAlign: "center", marginBottom: 12 }}>
        Start Automating WhatsApp
      </div>
      <div style={{ ...TYPE.displayMD, color: "#888888", textAlign: "center", marginBottom: 56 }}>
        Today
      </div>

      <div style={{ display: "flex", gap: 24, marginBottom: 56 }}>
        {[
          { label: "24/7 AI Responses", icon: "R" },
          { label: "44 Languages", icon: "L" },
          { label: "Instant Setup", icon: "S" },
        ].map((item) => (
          <div
            key={item.label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "14px 28px",
              borderRadius: 50,
              backgroundColor: "#F5F5F5",
              border: "1px solid #E0E0E0",
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 16,
                backgroundColor: "#222",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: 14,
                fontWeight: 800,
                fontFamily: FONT_FAMILY,
              }}
            >
              {item.icon}
            </div>
            <span style={{ fontSize: 20, fontWeight: 700, color: "#222", fontFamily: FONT_FAMILY }}>
              {item.label}
            </span>
          </div>
        ))}
      </div>

      <div
        style={{
          padding: "20px 56px",
          borderRadius: 14,
          backgroundColor: "#111111",
          color: "white",
          fontSize: 26,
          fontWeight: 800,
          fontFamily: FONT_FAMILY,
          marginBottom: 28,
        }}
      >
        Visit zingaro.ai
      </div>

      <div style={{ fontSize: 18, color: "#999", fontFamily: FONT_FAMILY, fontWeight: 500 }}>
        contact@zingaro.ai | +91 80194 86323
      </div>
    </AbsoluteFill>
  );
};
