import React from "react";
import { AbsoluteFill } from "remotion";
import { DashboardShell } from "../components/DashboardShell";
import { COLORS, WHATSAPP_TEMPLATES } from "../constants";
import { FONT_FAMILY } from "../../lib/typography";
import { loadSatoshiFonts } from "../../lib/fonts";

loadSatoshiFonts();

export const WA_Scene05_MessageTemplates: React.FC = () => {
  return (
    <AbsoluteFill>
      <DashboardShell activeNavItem="WhatsApp" pageTitle="Message Templates">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
          <div>
            <div style={{ fontSize: 26, fontWeight: 800, color: "#111", fontFamily: FONT_FAMILY, marginBottom: 4 }}>Message Templates</div>
            <div style={{ fontSize: 15, color: "#888", fontFamily: FONT_FAMILY }}>Create and manage reusable message templates</div>
          </div>
          <div style={{ padding: "12px 24px", borderRadius: 10, backgroundColor: "#111", color: "white", fontSize: 15, fontWeight: 600, fontFamily: FONT_FAMILY }}>
            + Create Template
          </div>
        </div>

        <div style={{ display: "flex", gap: 18, marginBottom: 28 }}>
          {WHATSAPP_TEMPLATES.map((t) => (
            <div key={t.name} style={{ flex: 1, backgroundColor: "#FFF", borderRadius: 12, padding: 26, border: `1px solid ${COLORS.inputBorder}`, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: 10, backgroundColor: "#F0F0F0", display: "flex", alignItems: "center", justifyContent: "center", color: "#555", fontSize: 20, fontWeight: 700, fontFamily: FONT_FAMILY }}>T</div>
                <span style={{ padding: "4px 10px", borderRadius: 8, backgroundColor: "#F0F0F0", color: "#666", fontSize: 12, fontWeight: 600, fontFamily: FONT_FAMILY }}>{t.status}</span>
              </div>
              <div style={{ fontSize: 18, fontWeight: 700, color: "#222", fontFamily: FONT_FAMILY, marginBottom: 4 }}>{t.name}</div>
              <div style={{ fontSize: 13, color: "#AAA", fontFamily: FONT_FAMILY, marginBottom: 16 }}>{t.category}</div>
              <div style={{ display: "flex", gap: 8 }}>
                {["Edit", "Preview"].map((btn) => (
                  <div key={btn} style={{ padding: "6px 14px", borderRadius: 6, border: `1px solid ${COLORS.inputBorder}`, fontSize: 13, fontWeight: 500, color: "#666", fontFamily: FONT_FAMILY }}>{btn}</div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ backgroundColor: "#FFF", borderRadius: 12, border: `1px solid ${COLORS.inputBorder}`, padding: 28, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
          <div style={{ fontSize: 20, fontWeight: 700, color: "#222", fontFamily: FONT_FAMILY, marginBottom: 22 }}>Template Editor</div>
          <div style={{ display: "flex", gap: 28 }}>
            <div style={{ flex: 1 }}>
              <div style={{ marginBottom: 18 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#444", fontFamily: FONT_FAMILY, marginBottom: 6 }}>Template Name</div>
                <div style={{ height: 44, borderRadius: 8, border: `1px solid ${COLORS.inputBorder}`, padding: "0 14px", display: "flex", alignItems: "center", fontSize: 15, color: "#333", fontFamily: FONT_FAMILY }}>Welcome Message</div>
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#444", fontFamily: FONT_FAMILY, marginBottom: 6 }}>Message Body</div>
                <div style={{ minHeight: 130, borderRadius: 8, border: `1px solid ${COLORS.inputBorder}`, padding: 14, fontSize: 15, color: "#333", fontFamily: FONT_FAMILY, lineHeight: 1.7 }}>
                  Hello <span style={{ backgroundColor: "#F0F0F0", color: "#555", padding: "2px 6px", borderRadius: 4, fontWeight: 600, fontSize: 13 }}>{"{{customer_name}}"}</span> ! Welcome to Zingaro AI.<br />How can we help you today?<br />Our AI assistant is ready to help 24/7.
                </div>
              </div>
            </div>
            <div style={{ width: 320 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#444", fontFamily: FONT_FAMILY, marginBottom: 6 }}>Preview</div>
              <div style={{ backgroundColor: "#E8E8E8", borderRadius: 12, padding: 18, minHeight: 200 }}>
                <div style={{ backgroundColor: "white", borderRadius: "0 10px 10px 10px", padding: "14px 18px", fontSize: 14, color: "#333", fontFamily: FONT_FAMILY, lineHeight: 1.6, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
                  Hello John! Welcome to Zingaro AI.<br />How can we help you today?<br />Our AI assistant is ready to help 24/7.
                  <div style={{ fontSize: 11, color: "#AAA", textAlign: "right", marginTop: 6 }}>10:30 AM</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DashboardShell>
    </AbsoluteFill>
  );
};
