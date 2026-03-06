import React from "react";
import { AbsoluteFill } from "remotion";
import { DashboardShell } from "../components/DashboardShell";
import { COLORS } from "../constants";
import { FONT_FAMILY } from "../../lib/typography";
import { loadSatoshiFonts } from "../../lib/fonts";

loadSatoshiFonts();

export const WA_Scene03_AddNumber: React.FC = () => {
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
            marginBottom: 28,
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

        {/* Form card - centered */}
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 12,
              padding: "28px 40px 36px",
              border: `1px solid ${COLORS.inputBorder}`,
              boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
            }}
          >
            {/* Back to list + title row */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M10 3L5 8l5 5" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <span style={{ fontSize: 15, color: "#555", fontFamily: FONT_FAMILY, fontWeight: 600 }}>
                  Back to list
                </span>
              </div>
              <span style={{ fontSize: 24, fontWeight: 800, color: "#111", fontFamily: FONT_FAMILY }}>
                Add WhatsApp Number
              </span>
            </div>

            {/* WhatsApp Phone Number */}
            <div style={{ marginBottom: 4 }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: "#333", fontFamily: FONT_FAMILY, marginBottom: 8 }}>
                WhatsApp Phone Number
              </div>
              <div style={{ display: "flex", gap: 12 }}>
                <div
                  style={{
                    width: 130,
                    height: 48,
                    borderRadius: 8,
                    border: `1px solid ${COLORS.inputBorder}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 14px",
                    fontSize: 15,
                    fontFamily: FONT_FAMILY,
                    color: "#333",
                    backgroundColor: "white",
                  }}
                >
                  <span style={{ fontWeight: 600 }}>IN +91</span>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M3 5l3 3 3-3" fill="none" stroke="#AAA" strokeWidth="1.5" />
                  </svg>
                </div>
                <div
                  style={{
                    flex: 1,
                    height: 48,
                    borderRadius: 8,
                    border: `1px solid ${COLORS.inputBorder}`,
                    display: "flex",
                    alignItems: "center",
                    padding: "0 14px",
                    fontSize: 15,
                    fontFamily: FONT_FAMILY,
                    color: "#333",
                    backgroundColor: "white",
                  }}
                >
                  9876543210
                </div>
              </div>
            </div>
            <div style={{ fontSize: 13, color: "#555", fontFamily: FONT_FAMILY, marginBottom: 2 }}>
              Full number: +91
            </div>
            <div style={{ fontSize: 12, color: "#999", fontFamily: FONT_FAMILY, marginBottom: 22 }}>
              Format: Enter 10-digit mobile number
            </div>

            {/* Meta Phone Number ID */}
            <div style={{ marginBottom: 4 }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: "#333", fontFamily: FONT_FAMILY, marginBottom: 8 }}>
                Meta Phone Number ID
              </div>
              <div
                style={{
                  height: 48,
                  borderRadius: 8,
                  border: `1px solid ${COLORS.inputBorder}`,
                  backgroundColor: "white",
                  display: "flex",
                  alignItems: "center",
                  padding: "0 14px",
                  fontSize: 15,
                  fontFamily: FONT_FAMILY,
                  color: "#333",
                }}
              >
                1234567890123456
              </div>
            </div>
            <div style={{ fontSize: 12, color: "#999", fontFamily: FONT_FAMILY, marginBottom: 22 }}>
              Found in your Meta Business Manager under WhatsApp settings (15-16 digits)
            </div>

            {/* WhatsApp Business Account ID */}
            <div style={{ marginBottom: 4 }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: "#333", fontFamily: FONT_FAMILY, marginBottom: 8 }}>
                WhatsApp Business Account ID
              </div>
              <div
                style={{
                  height: 48,
                  borderRadius: 8,
                  border: `1px solid ${COLORS.inputBorder}`,
                  backgroundColor: "white",
                  display: "flex",
                  alignItems: "center",
                  padding: "0 14px",
                  fontSize: 15,
                  fontFamily: FONT_FAMILY,
                  color: "#333",
                }}
              >
                2169816116814657
              </div>
            </div>
            <div style={{ fontSize: 12, color: "#999", fontFamily: FONT_FAMILY, marginBottom: 22 }}>
              Found in Meta Business Manager under WhatsApp Business Settings (15-16 digits)
            </div>

            {/* Permanent Access Token */}
            <div style={{ marginBottom: 4 }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: "#333", fontFamily: FONT_FAMILY, marginBottom: 8 }}>
                Permanent Access Token
              </div>
              <div
                style={{
                  height: 48,
                  borderRadius: 8,
                  border: `1px solid ${COLORS.inputBorder}`,
                  backgroundColor: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0 14px",
                  fontSize: 15,
                  fontFamily: FONT_FAMILY,
                  color: "#AAA",
                }}
              >
                <span>Enter your access token</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 4C4 4 1 10 1 10s3 6 9 6 9-6 9-6-3-6-9-6z" fill="none" stroke="#AAA" strokeWidth="1.5" />
                  <circle cx="10" cy="10" r="3" fill="none" stroke="#AAA" strokeWidth="1.5" />
                </svg>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#999", fontFamily: FONT_FAMILY, marginBottom: 22 }}>
              <div style={{ width: 14, height: 14, borderRadius: 7, border: "1.5px solid #999", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: "#999" }} />
              </div>
              Your token is encrypted and stored securely. We never expose it in our systems.
            </div>

            {/* Assign to Agent (Optional) */}
            <div style={{ marginBottom: 4 }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: "#333", fontFamily: FONT_FAMILY, marginBottom: 8 }}>
                Assign to Agent (Optional)
              </div>
              <div
                style={{
                  height: 48,
                  borderRadius: 8,
                  border: `1px solid ${COLORS.inputBorder}`,
                  backgroundColor: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0 14px",
                  fontSize: 15,
                  fontFamily: FONT_FAMILY,
                  color: "#AAA",
                }}
              >
                <span>No agent assigned</span>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M3 5l3 3 3-3" fill="none" stroke="#AAA" strokeWidth="1.5" />
                </svg>
              </div>
            </div>
            <div style={{ fontSize: 12, color: "#999", fontFamily: FONT_FAMILY, marginBottom: 32 }}>
              You can assign or change the agent later
            </div>

            {/* Test Connection - centered */}
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 15, color: "#555", fontFamily: FONT_FAMILY, fontWeight: 600 }}>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="#555" strokeWidth="1.5">
                  <path d="M8 2v12M2 8h12" strokeLinecap="round" />
                </svg>
                Test Connection
              </div>
            </div>

            {/* Buttons - full width side by side */}
            <div style={{ display: "flex", gap: 16 }}>
              <div
                style={{
                  flex: 1,
                  height: 50,
                  borderRadius: 10,
                  border: `1px solid ${COLORS.inputBorder}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 16,
                  fontWeight: 600,
                  color: "#666",
                  fontFamily: FONT_FAMILY,
                  backgroundColor: "white",
                }}
              >
                Cancel
              </div>
              <div
                style={{
                  flex: 1,
                  height: 50,
                  borderRadius: 10,
                  backgroundColor: "#111111",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  fontSize: 16,
                  fontWeight: 600,
                  color: "white",
                  fontFamily: FONT_FAMILY,
                }}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="white">
                  <path d="M10 2a8 8 0 00-6.9 12l-1 3.5 3.6-1A8 8 0 1010 2z" />
                </svg>
                Add Number
              </div>
            </div>
          </div>
        </div>
      </DashboardShell>
    </AbsoluteFill>
  );
};
