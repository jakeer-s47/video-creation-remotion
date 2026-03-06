import React from "react";
import { AbsoluteFill } from "remotion";
import { DashboardShell } from "../components/DashboardShell";
import { COLORS, DASHBOARD_STATS, RECENT_AGENTS } from "../constants";
import { FONT_FAMILY } from "../../lib/typography";
import { loadSatoshiFonts } from "../../lib/fonts";

loadSatoshiFonts();

const STAT_ICONS: Record<string, React.ReactNode> = {
  agents: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="8" r="4" fill={COLORS.teal} />
      <path d="M4 20c0-4 3-7 8-7s8 3 8 7" fill={COLORS.teal} opacity="0.4" />
    </svg>
  ),
  calls: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
      <path d="M5 4h3l2 5-2.5 1.5a13 13 0 006 6L15 14l5 2v3a2 2 0 01-2 2C9 21 3 15 3 6a2 2 0 012-2z" fill={COLORS.teal} />
    </svg>
  ),
  time: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke={COLORS.teal} strokeWidth="2" fill="none" />
      <path d="M12 7v5l3 3" stroke={COLORS.teal} strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  credits: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke={COLORS.teal} strokeWidth="2" fill="none" />
      <path d="M12 7v10M9 10h6M9 14h6" stroke={COLORS.teal} strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
};

export const WA_Scene01_DashboardOverview: React.FC = () => {
  return (
    <AbsoluteFill>
      <DashboardShell activeNavItem="Dashboard" pageTitle="Dashboard">
        {/* Welcome message */}
        <div
          style={{
            fontSize: 32,
            fontWeight: 800,
            color: COLORS.textDark,
            fontFamily: FONT_FAMILY,
            marginBottom: 28,
          }}
        >
          Welcome back, <span style={{ color: COLORS.teal }}>zingaro</span>
        </div>

        {/* Stats row */}
        <div style={{ display: "flex", gap: 20, marginBottom: 32 }}>
          {DASHBOARD_STATS.map((stat) => (
            <div
              key={stat.label}
              style={{
                flex: 1,
                backgroundColor: COLORS.cardBg,
                borderRadius: 14,
                padding: "24px 24px",
                border: `1px solid ${COLORS.inputBorder}`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 10,
                    backgroundColor: COLORS.tealBg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {STAT_ICONS[stat.icon]}
                </div>
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 500,
                    color: COLORS.textGray,
                    fontFamily: FONT_FAMILY,
                  }}
                >
                  {stat.label}
                </div>
              </div>
              <div
                style={{
                  fontSize: 40,
                  fontWeight: 800,
                  color: COLORS.textDark,
                  fontFamily: FONT_FAMILY,
                }}
              >
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Recent Agents section */}
        <div
          style={{
            backgroundColor: COLORS.cardBg,
            borderRadius: 14,
            padding: 28,
            border: `1px solid ${COLORS.inputBorder}`,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 24,
            }}
          >
            <div
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: COLORS.textDark,
                fontFamily: FONT_FAMILY,
              }}
            >
              Recent Agents
            </div>
            <div
              style={{
                padding: "10px 22px",
                borderRadius: 10,
                backgroundColor: COLORS.teal,
                color: "white",
                fontSize: 15,
                fontWeight: 600,
                fontFamily: FONT_FAMILY,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span style={{ fontSize: 18, fontWeight: 700 }}>+</span>
              Create Agent
            </div>
          </div>

          {/* Agent list */}
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {/* Header row */}
            <div
              style={{
                display: "flex",
                padding: "12px 0",
                borderBottom: `1px solid ${COLORS.inputBorder}`,
              }}
            >
              {["Agent Name", "Type", "Status", "Last Active", "Actions"].map((h) => (
                <div
                  key={h}
                  style={{
                    flex: 1,
                    fontSize: 13,
                    fontWeight: 600,
                    color: COLORS.textLightGray,
                    fontFamily: FONT_FAMILY,
                    textTransform: "uppercase",
                    letterSpacing: 0.5,
                  }}
                >
                  {h}
                </div>
              ))}
            </div>

            {/* Agent rows */}
            {RECENT_AGENTS.map((agent, i) => (
              <div
                key={agent.name}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "14px 0",
                  borderBottom: i < RECENT_AGENTS.length - 1 ? `1px solid ${COLORS.cardBorder}` : "none",
                }}
              >
                <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 18,
                      backgroundColor: agent.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                      fontSize: 14,
                      fontWeight: 700,
                      fontFamily: FONT_FAMILY,
                    }}
                  >
                    {agent.name.charAt(0).toUpperCase()}
                  </div>
                  <span style={{ fontSize: 16, fontWeight: 600, color: COLORS.textDark, fontFamily: FONT_FAMILY }}>
                    {agent.name}
                  </span>
                </div>
                <div style={{ flex: 1, fontSize: 14, color: COLORS.textGray, fontFamily: FONT_FAMILY }}>
                  Conversational
                </div>
                <div style={{ flex: 1 }}>
                  <span
                    style={{
                      padding: "4px 12px",
                      borderRadius: 12,
                      backgroundColor: i < 3 ? "rgba(34, 197, 94, 0.1)" : "rgba(156, 163, 175, 0.1)",
                      color: i < 3 ? COLORS.successGreen : COLORS.textLightGray,
                      fontSize: 13,
                      fontWeight: 600,
                      fontFamily: FONT_FAMILY,
                    }}
                  >
                    {i < 3 ? "Active" : "Inactive"}
                  </span>
                </div>
                <div style={{ flex: 1, fontSize: 14, color: COLORS.textGray, fontFamily: FONT_FAMILY }}>
                  {i === 0 ? "2 min ago" : i === 1 ? "1 hour ago" : i === 2 ? "3 hours ago" : "1 day ago"}
                </div>
                <div style={{ flex: 1, display: "flex", gap: 8 }}>
                  <div
                    style={{
                      padding: "6px 14px",
                      borderRadius: 6,
                      border: `1px solid ${COLORS.inputBorder}`,
                      fontSize: 13,
                      fontWeight: 500,
                      color: COLORS.textGray,
                      fontFamily: FONT_FAMILY,
                    }}
                  >
                    Edit
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </DashboardShell>
    </AbsoluteFill>
  );
};
