import React from "react";
import { COLORS } from "../constants";
import { FONT_FAMILY } from "../../lib/typography";

interface DashboardShellProps {
  activeNavItem: string;
  pageTitle: string;
  children: React.ReactNode;
}

export const DashboardShell: React.FC<DashboardShellProps> = ({
  children,
}) => {
  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        display: "flex",
        flexDirection: "column",
        fontFamily: FONT_FAMILY,
        backgroundColor: "#FFFFFF",
      }}
    >
      {/* Top header bar */}
      <div
        style={{
          height: 72,
          backgroundColor: "#111111",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 48px",
          flexShrink: 0,
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              backgroundColor: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
              fontWeight: 900,
              color: "#111111",
              fontFamily: FONT_FAMILY,
            }}
          >
            Z
          </div>
          <span
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: "#FFFFFF",
              fontFamily: FONT_FAMILY,
              letterSpacing: -0.3,
            }}
          >
            Zingaro Ai
          </span>
        </div>

        {/* Right side - search, bell, avatar */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 260,
              height: 38,
              borderRadius: 8,
              backgroundColor: "rgba(255,255,255,0.1)",
              display: "flex",
              alignItems: "center",
              padding: "0 14px",
              gap: 8,
            }}
          >
            <svg width="15" height="15" viewBox="0 0 16 16">
              <circle cx="7" cy="7" r="5" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
              <line x1="11" y1="11" x2="14" y2="14" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", fontFamily: FONT_FAMILY }}>
              Search...
            </span>
          </div>

          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 8,
              backgroundColor: "rgba(255,255,255,0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="rgba(255,255,255,0.5)">
              <path d="M9 2a5 5 0 00-5 5v3l-1 2h12l-1-2V7a5 5 0 00-5-5zM7.5 14a1.5 1.5 0 003 0" />
            </svg>
          </div>

          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 19,
              backgroundColor: "#333",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#CCC",
              fontSize: 14,
              fontWeight: 700,
              fontFamily: FONT_FAMILY,
            }}
          >
            Z
          </div>
        </div>
      </div>

      {/* Page content */}
      <div
        style={{
          flex: 1,
          padding: "40px 64px",
          overflow: "hidden",
          backgroundColor: "#FAFAFA",
        }}
      >
        {children}
      </div>
    </div>
  );
};
