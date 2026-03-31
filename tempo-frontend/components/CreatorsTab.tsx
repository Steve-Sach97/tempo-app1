"use client";

import { useState } from "react";
import { C } from "@/lib/tokens";
import { Creator, CreatorStatus } from "@/lib/types";
import { CREATORS } from "@/lib/mockData";
import Avatar from "./Avatar";
import Badge from "./Badge";

const PLATFORM_DOT: Record<string, string> = {
  Instagram: "#E1306C",
  YouTube:   "#FF0000",
  TikTok:    "#69C9D0",
};

type Filter = "All" | "Active" | "Past Partners";

function filterCreators(creators: Creator[], filter: Filter): Creator[] {
  if (filter === "Active") return creators.filter(c => c.status === "ACTIVE" || c.status === "UNDER_REVIEW");
  if (filter === "Past Partners") return creators.filter(c => c.status === "COMPLETED");
  return creators;
}

function Stars({ count }: { count: number | null }) {
  if (count === null) return <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: 11, color: C.muted }}>—</span>;
  return (
    <span style={{ letterSpacing: 1 }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} style={{ color: i < count ? C.gold : C.b2, fontSize: 13 }}>★</span>
      ))}
    </span>
  );
}

function CreatorDetailPanel({ creator, onNewDeal }: { creator: Creator; onNewDeal: () => void }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Profile card */}
      <div style={{
        background: C.s1,
        border: `1px solid ${C.b0}`,
        borderRadius: 14,
        padding: "20px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
          <Avatar name={creator.name} color={creator.avatarColor} size={52} />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "var(--font-syne)", fontWeight: 700, fontSize: 16, color: C.white }}>{creator.name}</div>
            <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: 12, color: C.muted, marginTop: 1 }}>{creator.handle}</div>
            <div style={{ marginTop: 5 }}>
              <Stars count={creator.rating} />
            </div>
          </div>
          <Badge status={creator.status} />
        </div>

        {/* Stats grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
          {[
            ["Followers",    creator.followers],
            ["Platform",     creator.platform],
            ["Avg Engagement", creator.avgEngagement],
            ["Niche",        creator.niche],
            ["Total Deals",  creator.totalDeals.toString()],
            ["Total Paid",   creator.totalPaid > 0 ? `$${creator.totalPaid.toLocaleString()}` : "—"],
            ["Last Deal",    creator.lastDeal],
          ].map(([k, v]) => (
            <div key={k} style={{
              background: C.s2,
              borderRadius: 8,
              padding: "8px 10px",
            }}>
              <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", color: C.muted, marginBottom: 3 }}>{k}</div>
              <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: 12, color: C.white }}>{v}</div>
            </div>
          ))}
        </div>

        <button
          onClick={onNewDeal}
          style={{
            width: "100%",
            background: C.gold, color: C.bg,
            border: "none", padding: "10px", borderRadius: 8,
            fontFamily: "var(--font-dm-mono)", fontWeight: 600, fontSize: 13,
            cursor: "pointer",
          }}
        >
          + New Deal
        </button>
      </div>

      {/* Deal history */}
      <div style={{
        background: C.s1,
        border: `1px solid ${C.b0}`,
        borderRadius: 14,
        padding: "16px 20px",
      }}>
        <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: 10, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: C.muted, marginBottom: 12 }}>
          Deal History
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {creator.deals.map((deal, i) => {
            const statusColors: Record<string, string> = {
              COMPLETED: C.green,
              IN_ESCROW: C.blue,
              FUNDED: C.green,
              UNDER_REVIEW: C.orange,
              DRAFT: C.dim,
              DISPUTED: C.red,
            };
            const dotColor = statusColors[deal.status] ?? C.dim;
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 7, height: 7, borderRadius: "50%", background: dotColor, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontFamily: "var(--font-dm-sans)", fontSize: 12, color: C.white }}>{deal.campaign}</div>
                    <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: 10, color: C.muted }}>{deal.date}</div>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
                  <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: 12, color: C.white }}>${deal.amount.toLocaleString()}</span>
                  <Badge status={deal.status} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

interface Props {
  onNewDeal: () => void;
}

export default function CreatorsTab({ onNewDeal }: Props) {
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<Creator>(CREATORS[0]);

  const visible = filterCreators(CREATORS, filter);

  const totalPaid = CREATORS.reduce((s, c) => s + c.totalPaid, 0);
  const active = CREATORS.filter(c => c.status === "ACTIVE" || c.status === "UNDER_REVIEW").length;
  const avgEngage = (
    CREATORS.reduce((s, c) => s + parseFloat(c.avgEngagement), 0) / CREATORS.length
  ).toFixed(1) + "%";

  return (
    <div style={{ padding: "24px 32px" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
        <div>
          <div style={{ fontFamily: "var(--font-syne)", fontWeight: 800, fontSize: 22, color: C.white }}>Creators</div>
          <div style={{ fontFamily: "var(--font-dm-sans)", fontSize: 13, color: C.muted, marginTop: 2 }}>
            {CREATORS.length} creators in your roster
          </div>
        </div>
        <button
          onClick={onNewDeal}
          style={{
            background: C.gold, color: C.bg,
            border: "none", padding: "9px 20px", borderRadius: 8,
            fontFamily: "var(--font-dm-mono)", fontWeight: 600, fontSize: 13,
            cursor: "pointer",
            display: "flex", alignItems: "center", gap: 6,
          }}
        >
          + Invite Creator
        </button>
      </div>

      {/* Summary stats */}
      <div style={{ display: "flex", gap: 14, marginBottom: 24 }}>
        {[
          { label: "Total Creators",   value: CREATORS.length.toString(),          accent: C.white },
          { label: "Active Now",       value: active.toString(),                    accent: C.green },
          { label: "Total Paid Out",   value: `$${totalPaid.toLocaleString()}`,    accent: C.gold },
          { label: "Avg Engagement",   value: avgEngage,                            accent: C.blue },
        ].map(stat => (
          <div key={stat.label} style={{
            flex: 1,
            background: C.s1,
            border: `1px solid ${C.b0}`,
            borderRadius: 12,
            padding: "14px 18px",
          }}>
            <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase", color: C.muted, marginBottom: 6 }}>{stat.label}</div>
            <div style={{ fontFamily: "var(--font-syne)", fontWeight: 700, fontSize: 22, color: stat.accent }}>{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Main grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 20, alignItems: "start" }}>
        {/* Left — table */}
        <div>
          {/* Filter pills */}
          <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
            {(["All", "Active", "Past Partners"] as Filter[]).map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: "6px 16px",
                  borderRadius: 20,
                  border: filter === f ? `1px solid ${C.goldBdr}` : `1px solid ${C.b1}`,
                  background: filter === f ? C.goldLo : "transparent",
                  color: filter === f ? C.gold : C.dim,
                  fontFamily: "var(--font-dm-mono)", fontSize: 12,
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Table */}
          <div style={{
            background: C.s1,
            border: `1px solid ${C.b0}`,
            borderRadius: 14,
            overflow: "hidden",
          }}>
            {/* Column headers */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "2fr 1.6fr 80px 120px 110px",
              padding: "10px 18px",
              borderBottom: `1px solid ${C.b0}`,
            }}>
              {["Creator", "Platform", "Deals", "Total Paid", "Status"].map(h => (
                <span key={h} style={{ fontFamily: "var(--font-dm-mono)", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: C.muted }}>{h}</span>
              ))}
            </div>

            {/* Rows */}
            {visible.map(creator => {
              const isSelected = selected.id === creator.id;
              return (
                <div
                  key={creator.id}
                  onClick={() => setSelected(creator)}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "2fr 1.6fr 80px 120px 110px",
                    padding: "13px 18px",
                    borderBottom: `1px solid ${C.b0}`,
                    borderLeft: isSelected ? `2px solid ${C.gold}` : "2px solid transparent",
                    background: isSelected ? C.goldLo : "transparent",
                    cursor: "pointer",
                    alignItems: "center",
                    transition: "background 0.12s",
                  }}
                  onMouseEnter={e => {
                    if (!isSelected) (e.currentTarget as HTMLDivElement).style.background = C.s2;
                  }}
                  onMouseLeave={e => {
                    if (!isSelected) (e.currentTarget as HTMLDivElement).style.background = "transparent";
                  }}
                >
                  {/* Creator */}
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <Avatar name={creator.name} color={creator.avatarColor} size={34} />
                    <div>
                      <div style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 600, fontSize: 13, color: C.white }}>{creator.name}</div>
                      <div style={{ fontFamily: "var(--font-dm-sans)", fontSize: 11, color: C.muted }}>{creator.niche}</div>
                    </div>
                  </div>

                  {/* Platform */}
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ width: 7, height: 7, borderRadius: "50%", background: PLATFORM_DOT[creator.platform] ?? C.dim, flexShrink: 0 }} />
                    <div>
                      <div style={{ fontFamily: "var(--font-dm-sans)", fontSize: 12, color: C.white }}>{creator.platform}</div>
                      <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: 11, color: C.muted }}>{creator.followers}</div>
                    </div>
                  </div>

                  {/* Deals */}
                  <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: 13, color: C.white }}>{creator.totalDeals}</span>

                  {/* Total Paid */}
                  <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: 13, color: creator.totalPaid > 0 ? C.white : C.muted }}>
                    {creator.totalPaid > 0 ? `$${creator.totalPaid.toLocaleString()}` : "—"}
                  </span>

                  {/* Status */}
                  <Badge status={creator.status} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Right — detail panel */}
        <CreatorDetailPanel creator={selected} onNewDeal={onNewDeal} />
      </div>
    </div>
  );
}
