import { C } from "@/lib/tokens";

interface StatCardProps {
  label: string;
  value: string | React.ReactNode;
  sub?: string | React.ReactNode;
  accent?: string;
  flex?: number;
  highlight?: boolean;
}

import React from "react";

// ui-ux-pro-max: Executive Dashboard pattern — large KPI cards, sparklines, status indicators
export default function StatCard({ label, value, sub, accent, flex = 1, highlight = false }: StatCardProps) {
  return (
    <div
      style={{
        flex,
        // Glassmorphism-lite: subtle translucent layer over navy bg
        background: highlight
          ? `linear-gradient(135deg, rgba(245,192,0,0.08) 0%, ${C.s1} 60%)`
          : C.s1,
        border: highlight
          ? `1px solid ${C.goldBdr}`
          : `1px solid ${C.glassBdr}`,
        borderRadius: 16,
        padding: "20px 22px",
        display: "flex",
        flexDirection: "column",
        gap: 9,
        position: "relative",
        overflow: "hidden",
        // Subtle inner shadow for depth (ui-ux-pro-max: box shadow for executive cards)
        boxShadow: highlight
          ? `0 0 0 1px ${C.goldBdr}, 0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(245,192,0,0.08)`
          : `0 2px 16px rgba(0,0,0,0.25), inset 0 1px 0 ${C.b0}`,
      }}
    >
      {highlight && (
        <>
          {/* Gold top accent bar */}
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: 2,
            background: `linear-gradient(90deg, ${C.gold} 0%, rgba(245,192,0,0.4) 100%)`,
            borderRadius: "16px 16px 0 0",
          }} />
          {/* Subtle glow in corner */}
          <div style={{
            position: "absolute", top: -30, right: -30,
            width: 100, height: 100,
            background: `radial-gradient(circle, rgba(245,192,0,0.12) 0%, transparent 70%)`,
            pointerEvents: "none",
          }} />
        </>
      )}
      <span style={{
        fontFamily: "var(--font-dm-mono)",
        fontSize: 10,
        fontWeight: 500,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: C.muted,
      }}>
        {label}
      </span>
      {/* ui-ux-pro-max: large font-size 24-48px for executive KPI values */}
      <span style={{
        fontFamily: "var(--font-syne)",
        fontSize: 28,
        fontWeight: 700,
        color: accent ?? C.white,
        lineHeight: 1,
        letterSpacing: "-0.02em",
      }}>
        {value}
      </span>
      {sub && (
        <span style={{
          fontFamily: "var(--font-dm-sans)",
          fontSize: 11,
          color: C.dim,
          lineHeight: 1.4,
        }}>
          {sub}
        </span>
      )}
    </div>
  );
}
