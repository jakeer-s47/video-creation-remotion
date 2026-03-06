import React from "react";
import { AbsoluteFill } from "remotion";
import { DashboardShell } from "../components/DashboardShell";
import { COLORS, CHAT_MESSAGES } from "../constants";
import { FONT_FAMILY } from "../../lib/typography";
import { loadSatoshiFonts } from "../../lib/fonts";

loadSatoshiFonts();

const ChatBubble: React.FC<{ text: string; isUser: boolean; time: string }> = ({ text, isUser, time }) => (
  <div style={{ display: "flex", justifyContent: isUser ? "flex-end" : "flex-start", marginBottom: 10 }}>
    <div
      style={{
        maxWidth: "80%",
        backgroundColor: isUser ? "#D5D5D5" : "white",
        borderRadius: isUser ? "10px 0 10px 10px" : "0 10px 10px 10px",
        padding: "10px 14px",
        fontSize: 14,
        color: "#222",
        fontFamily: FONT_FAMILY,
        lineHeight: 1.5,
        boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
      }}
    >
      {text}
      <div style={{ fontSize: 10, color: "#AAA", textAlign: "right", marginTop: 4 }}>{time}</div>
    </div>
  </div>
);

export const WA_Scene06_LivePreview: React.FC = () => {
  return (
    <AbsoluteFill>
      <DashboardShell activeNavItem="WhatsApp" pageTitle="WhatsApp - Live">
        <div style={{ display: "flex", gap: 36, height: "100%" }}>
          {/* Left panel - stats */}
          <div style={{ flex: 1 }}>
            <div style={{ backgroundColor: "#FFF", borderRadius: 12, padding: 28, border: `1px solid ${COLORS.inputBorder}`, marginBottom: 22, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 22 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: "#DDD", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="26" height="26" viewBox="0 0 22 22" fill="#777"><path d="M11 2a9 9 0 00-7.8 13.5L2 20l4.5-1.2A9 9 0 1011 2z" /></svg>
                  </div>
                  <div>
                    <div style={{ fontSize: 20, fontWeight: 700, color: "#222", fontFamily: FONT_FAMILY }}>+919573815961</div>
                    <div style={{ fontSize: 14, color: "#888", fontFamily: FONT_FAMILY }}>Zingaro Support</div>
                  </div>
                </div>
                <span style={{ padding: "5px 16px", borderRadius: 12, backgroundColor: "#F0F0F0", color: "#555", fontSize: 13, fontWeight: 600, fontFamily: FONT_FAMILY }}>Active</span>
              </div>
              <div style={{ display: "flex", gap: 16 }}>
                {[{ label: "Today's Chats", value: "47" }, { label: "Resolved", value: "42" }, { label: "Avg Response", value: "0.8s" }].map((s) => (
                  <div key={s.label} style={{ flex: 1, padding: "16px 18px", borderRadius: 10, backgroundColor: "#F5F5F5" }}>
                    <div style={{ fontSize: 12, color: "#AAA", fontFamily: FONT_FAMILY, marginBottom: 4 }}>{s.label}</div>
                    <div style={{ fontSize: 30, fontWeight: 800, color: "#222", fontFamily: FONT_FAMILY }}>{s.value}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ backgroundColor: "#FFF", borderRadius: 12, padding: 28, border: `1px solid ${COLORS.inputBorder}`, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: "#222", fontFamily: FONT_FAMILY, marginBottom: 18 }}>Assigned AI Agent</div>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: "#333", display: "flex", alignItems: "center", justifyContent: "center", color: "#CCC", fontSize: 16, fontWeight: 700, fontFamily: FONT_FAMILY }}>SA</div>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 600, color: "#222", fontFamily: FONT_FAMILY }}>Sales Assistant</div>
                  <div style={{ fontSize: 13, color: "#888", fontFamily: FONT_FAMILY }}>Online</div>
                </div>
              </div>
            </div>
          </div>

          {/* Phone Mockup - larger */}
          <div style={{ width: 420, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ width: 390, height: 780, borderRadius: 36, backgroundColor: "#1A1A1A", padding: 8, boxShadow: "0 20px 60px rgba(0,0,0,0.25)" }}>
              <div style={{ width: "100%", height: "100%", borderRadius: 28, backgroundColor: "#E8E8E8", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                <div style={{ height: 64, backgroundColor: "#333", display: "flex", alignItems: "center", padding: "0 16px", gap: 12 }}>
                  <svg width="18" height="18" viewBox="0 0 20 20" fill="white" opacity={0.7}><path d="M12 4L6 10l6 6" fill="none" stroke="white" strokeWidth="2.5" /></svg>
                  <div style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 15, fontWeight: 700, fontFamily: FONT_FAMILY }}>Z</div>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 600, color: "white", fontFamily: FONT_FAMILY }}>Zingaro Support</div>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", fontFamily: FONT_FAMILY }}>online</div>
                  </div>
                </div>
                <div style={{ flex: 1, padding: 16, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                  <ChatBubble text={CHAT_MESSAGES[0].text} isUser={true} time="10:30 AM" />
                  <ChatBubble text={CHAT_MESSAGES[1].text} isUser={false} time="10:30 AM" />
                  <ChatBubble text={CHAT_MESSAGES[2].text} isUser={true} time="10:31 AM" />
                  <ChatBubble text={CHAT_MESSAGES[3].text} isUser={false} time="10:31 AM" />
                </div>
                <div style={{ height: 52, backgroundColor: "#DDD", display: "flex", alignItems: "center", padding: "0 12px", gap: 10 }}>
                  <div style={{ flex: 1, height: 36, borderRadius: 18, backgroundColor: "white", display: "flex", alignItems: "center", padding: "0 14px", fontSize: 14, color: "#AAA", fontFamily: FONT_FAMILY }}>Type a message...</div>
                  <div style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: "#555", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="16" height="16" viewBox="0 0 18 18" fill="white"><path d="M2 9l7-7v5h7v4h-7v5z" transform="rotate(-45, 9, 9)" /></svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DashboardShell>
    </AbsoluteFill>
  );
};
