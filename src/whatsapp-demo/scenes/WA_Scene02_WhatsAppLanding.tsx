import React from "react";
import { AbsoluteFill } from "remotion";
import { DashboardShell } from "../components/DashboardShell";
import { COLORS, CONNECTED_NUMBERS } from "../constants";
import { FONT_FAMILY } from "../../lib/typography";
import { loadSatoshiFonts } from "../../lib/fonts";

loadSatoshiFonts();

export const WA_Scene02_WhatsAppLanding: React.FC = () => {
  return (
    <AbsoluteFill>
      <DashboardShell activeNavItem="WhatsApp" pageTitle="WhatsApp">
        {/* Page header with icon */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <svg width="36" height="36" viewBox="0 0 32 32" fill="#555">
            <path d="M16 3a13 13 0 00-11.2 19.5L3 29l6.5-1.8A13 13 0 1016 3z" />
          </svg>
          <span style={{ fontSize: 34, fontWeight: 800, color: "#111", fontFamily: FONT_FAMILY }}>
            WhatsApp Management
          </span>
        </div>
        <div style={{ fontSize: 16, color: "#888", fontFamily: FONT_FAMILY, marginBottom: 28 }}>
          Connect your WhatsApp Business API numbers and assign them to agents
        </div>

        {/* Security notice */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: 12,
            padding: "16px 24px",
            borderRadius: 10,
            backgroundColor: COLORS.warningBg,
            border: `1px solid ${COLORS.warningBorder}`,
            marginBottom: 16,
          }}
        >
          <div style={{ width: 22, height: 22, borderRadius: 11, border: "2px solid #999", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
            <div style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: "#999" }} />
          </div>
          <div style={{ fontSize: 15, color: "#555", fontFamily: FONT_FAMILY, lineHeight: 1.6 }}>
            <span style={{ fontWeight: 700, color: "#333" }}>Your credentials are secure.</span>{" "}
            We are SOC 2 compliant and follow industry best practices for data protection. Access tokens are encrypted at rest and never exposed in our systems.
          </div>
        </div>

        {/* Voice Calling Banner */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: 12,
            padding: "16px 24px",
            borderRadius: 10,
            backgroundColor: COLORS.infoBg,
            border: `1px solid ${COLORS.infoBorder}`,
            marginBottom: 28,
          }}
        >
          <svg width="22" height="22" viewBox="0 0 20 20" fill="#666" style={{ flexShrink: 0, marginTop: 2 }}>
            <path d="M4 3h3l2 4-2.5 1.5a11 11 0 005 5L13 11l4 2v3a2 2 0 01-2 2C8 18 2 12 2 5a2 2 0 012-2z" />
          </svg>
          <div style={{ fontSize: 15, fontFamily: FONT_FAMILY, lineHeight: 1.6 }}>
            <span style={{ fontWeight: 700, color: "#333" }}>WhatsApp Voice Calling Available</span>
            <br />
            <span style={{ color: "#666" }}>Voice calling is ready to use. Enable it for any active WhatsApp number with an assigned agent to receive voice calls.</span>
          </div>
        </div>

        {/* + Add WhatsApp Number button */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 24 }}>
          <div
            style={{
              padding: "12px 28px",
              borderRadius: 10,
              backgroundColor: "#111111",
              color: "white",
              fontSize: 16,
              fontWeight: 600,
              fontFamily: FONT_FAMILY,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span style={{ fontSize: 18, fontWeight: 700 }}>+</span>
            Add WhatsApp Number
          </div>
        </div>

        {/* Connected Number Cards */}
        {CONNECTED_NUMBERS.map((num) => (
          <div
            key={num.phone}
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 12,
              border: `1px solid ${COLORS.inputBorder}`,
              padding: "26px 32px",
              marginBottom: 18,
              boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
                  <span style={{ fontSize: 22, fontWeight: 700, color: "#222", fontFamily: FONT_FAMILY }}>
                    {num.name}
                  </span>
                  <span
                    style={{
                      padding: "4px 14px",
                      borderRadius: 12,
                      backgroundColor: "#F0F0F0",
                      color: "#555",
                      fontSize: 13,
                      fontWeight: 600,
                      fontFamily: FONT_FAMILY,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <div style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: "#888" }} />
                    {num.status}
                  </span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <div style={{ fontSize: 15, color: "#666", fontFamily: FONT_FAMILY }}>
                    Phone: {num.phone}
                  </div>
                  <div style={{ fontSize: 15, color: "#666", fontFamily: FONT_FAMILY }}>
                    Meta ID: {num.metaId}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontFamily: FONT_FAMILY }}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="#888">
                      <path d="M3 2h2l1.5 3-1.8 1.2a8 8 0 004 4L10 8.5l3 1.5v2a1.5 1.5 0 01-1.5 1.5C6 13.5 2.5 10 2.5 4.5A1.5 1.5 0 013 3z" />
                    </svg>
                    <span style={{ color: "#666" }}>Voice:</span>
                    <span style={{ color: "#555", fontWeight: 600 }}>{num.voice}</span>
                  </div>
                </div>
              </div>

              {/* Right side - action icons */}
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <div style={{ width: 40, height: 40, borderRadius: 8, backgroundColor: "#F5F5F5", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="20" height="20" viewBox="0 0 18 18" fill="#777">
                    <path d="M3 2h2.5l1.5 3-2 1.2a9 9 0 004.3 4.3L10.5 9l3 1.5v2.5a1.5 1.5 0 01-1.5 1.5C6 14.5 1.5 10 1.5 3.5A1.5 1.5 0 013 2z" />
                  </svg>
                </div>
                <div style={{ width: 40, height: 40, borderRadius: 8, backgroundColor: "#F5F5F5", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="20" height="20" viewBox="0 0 18 18" fill="none" stroke="#777" strokeWidth="1.5">
                    <path d="M12 3l3 3L6 15H3v-3L12 3z" />
                  </svg>
                </div>
                <div style={{ width: 40, height: 40, borderRadius: 8, backgroundColor: "#F5F5F5", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="20" height="20" viewBox="0 0 18 18" fill="none" stroke="#777" strokeWidth="1.5">
                    <path d="M3 5h12M7 5V3h4v2M5 5v10h8V5" />
                    <path d="M8 8v5M10 8v5" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        ))}
      </DashboardShell>
    </AbsoluteFill>
  );
};
