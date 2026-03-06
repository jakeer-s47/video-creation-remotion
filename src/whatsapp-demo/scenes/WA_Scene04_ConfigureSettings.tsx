import React from "react";
import { AbsoluteFill } from "remotion";
import { DashboardShell } from "../components/DashboardShell";
import { COLORS } from "../constants";
import { FONT_FAMILY } from "../../lib/typography";
import { loadSatoshiFonts } from "../../lib/fonts";

loadSatoshiFonts();

const ToggleSwitch: React.FC<{ isOn: boolean }> = ({ isOn }) => (
  <div
    style={{
      width: 48,
      height: 26,
      borderRadius: 13,
      backgroundColor: isOn ? "#333" : "#D1D5DB",
      padding: 2,
      display: "flex",
      alignItems: "center",
      justifyContent: isOn ? "flex-end" : "flex-start",
    }}
  >
    <div style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: "white", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }} />
  </div>
);

export const WA_Scene04_ConfigureSettings: React.FC = () => {
  return (
    <AbsoluteFill>
      <DashboardShell activeNavItem="WhatsApp" pageTitle="WhatsApp Settings">
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 22 }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 3L5 8l5 5" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span style={{ fontSize: 14, color: "#555", fontFamily: FONT_FAMILY, fontWeight: 600 }}>Back to WhatsApp</span>
        </div>

        <div
          style={{
            display: "flex", alignItems: "center", gap: 16, marginBottom: 26,
            backgroundColor: "#FFF", borderRadius: 12, padding: "22px 28px", border: `1px solid ${COLORS.inputBorder}`, boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
          }}
        >
          <div style={{ width: 54, height: 54, borderRadius: 27, backgroundColor: "#DDD", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="#777"><path d="M12 2a10 10 0 00-8.6 15L2 22l5-1.4A10 10 0 1012 2z" /></svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#222", fontFamily: FONT_FAMILY }}>+919573815961</div>
            <div style={{ fontSize: 14, color: "#888", fontFamily: FONT_FAMILY }}>Zingaro Support</div>
          </div>
          <span style={{ padding: "5px 16px", borderRadius: 12, backgroundColor: "#F0F0F0", color: "#555", fontSize: 13, fontWeight: 600, fontFamily: FONT_FAMILY }}>Active</span>
        </div>

        <div style={{ display: "flex", gap: 0, marginBottom: 26, borderBottom: `1px solid ${COLORS.inputBorder}` }}>
          {["General", "Auto-Reply", "AI Agent"].map((tab, i) => (
            <div key={tab} style={{ padding: "12px 28px", fontSize: 15, fontWeight: i === 0 ? 600 : 400, fontFamily: FONT_FAMILY, color: i === 0 ? "#111" : "#888", borderBottom: i === 0 ? "2px solid #111" : "2px solid transparent", marginBottom: -1 }}>
              {tab}
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <div style={{ backgroundColor: "#FFF", borderRadius: 12, padding: 28, border: `1px solid ${COLORS.inputBorder}`, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: "#222", fontFamily: FONT_FAMILY, marginBottom: 22 }}>Business Profile</div>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 26 }}>
                <div style={{ width: 60, height: 60, borderRadius: 30, backgroundColor: "#222", display: "flex", alignItems: "center", justifyContent: "center", color: "#CCC", fontSize: 28, fontWeight: 800, fontFamily: FONT_FAMILY }}>Z</div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#555", fontFamily: FONT_FAMILY, textDecoration: "underline" }}>Change Logo</div>
                  <div style={{ fontSize: 12, color: "#AAA", fontFamily: FONT_FAMILY }}>PNG or JPG, max 5MB</div>
                </div>
              </div>
              {[
                { label: "Business Name", value: "Zingaro AI" },
                { label: "Description", value: "AI-powered business automation platform" },
                { label: "Website", value: "https://zingaro.ai" },
              ].map((f) => (
                <div key={f.label} style={{ marginBottom: 18 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#444", fontFamily: FONT_FAMILY, marginBottom: 6 }}>{f.label}</div>
                  <div style={{ height: 44, borderRadius: 8, border: `1px solid ${COLORS.inputBorder}`, padding: "0 14px", display: "flex", alignItems: "center", fontSize: 15, color: "#333", fontFamily: FONT_FAMILY }}>{f.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ flex: 1 }}>
            <div style={{ backgroundColor: "#FFF", borderRadius: 12, padding: 28, border: `1px solid ${COLORS.inputBorder}`, marginBottom: 22, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: "#222", fontFamily: FONT_FAMILY, marginBottom: 22 }}>Auto-Reply</div>
              {[
                { label: "Enable Auto-Reply", desc: "Automatically respond to messages", isOn: true },
                { label: "Welcome Message", desc: "Send greeting to new conversations", isOn: true },
                { label: "Out of Hours Reply", desc: "Reply when agents are offline", isOn: false },
              ].map((item) => (
                <div key={item.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: `1px solid ${COLORS.cardBorder}` }}>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 600, color: "#333", fontFamily: FONT_FAMILY }}>{item.label}</div>
                    <div style={{ fontSize: 13, color: "#AAA", fontFamily: FONT_FAMILY, marginTop: 2 }}>{item.desc}</div>
                  </div>
                  <ToggleSwitch isOn={item.isOn} />
                </div>
              ))}
            </div>

            <div style={{ backgroundColor: "#FFF", borderRadius: 12, padding: 28, border: `1px solid ${COLORS.inputBorder}`, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: "#222", fontFamily: FONT_FAMILY, marginBottom: 18 }}>AI Agent</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#444", fontFamily: FONT_FAMILY, marginBottom: 6 }}>Assigned Agent</div>
              <div style={{ height: 48, borderRadius: 8, border: "2px solid #333", padding: "0 14px", display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 15, fontFamily: FONT_FAMILY, color: "#222", boxShadow: "0 0 0 3px rgba(0,0,0,0.05)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: "#333", display: "flex", alignItems: "center", justifyContent: "center", color: "#CCC", fontSize: 11, fontWeight: 700 }}>SA</div>
                  <span style={{ fontWeight: 600 }}>Sales Assistant</span>
                </div>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 5l3 3 3-3" fill="none" stroke="#AAA" strokeWidth="1.5" /></svg>
              </div>
            </div>
          </div>
        </div>
      </DashboardShell>
    </AbsoluteFill>
  );
};
