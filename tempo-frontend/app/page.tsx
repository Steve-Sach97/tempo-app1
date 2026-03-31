"use client";

import { useState, useEffect, useRef } from "react";
import { C } from "@/lib/tokens";
import { Deal } from "@/lib/types";
import { DEALS, CREATORS, CHART_DATA, ACTIVITY } from "@/lib/mockData";
import Logo from "@/components/Logo";
import Avatar from "@/components/Avatar";
import Badge from "@/components/Badge";
import StatCard from "@/components/StatCard";
import DealCard from "@/components/DealCard";
import AreaSparkline from "@/components/charts/AreaSparkline";
import CreateDealModal from "@/components/CreateDealModal";
import CreatorsTab from "@/components/CreatorsTab";

const NAV_TABS = ["Dashboard", "Deals", "Creators", "Escrow", "Tax & 1099", "Settings"];

// Animated counter hook
function useCounter(target: number, duration = 1200) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const frame = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(ease * target));
      if (progress < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }, [target, duration]);
  return value;
}

function AnimatedDollar({ target }: { target: number }) {
  const v = useCounter(target);
  return <>${v.toLocaleString()}</>;
}

function AnimatedNumber({ target }: { target: number }) {
  const v = useCounter(target);
  return <>{v}</>;
}

const PLATFORM_DOT: Record<string, string> = {
  Instagram: "#E1306C",
  YouTube:   "#FF0000",
  TikTok:    "#69C9D0",
  "Twitter/X": "#1DA1F2",
};

function DealDetailPanel({ deal }: { deal: Deal }) {
  const progress = deal.totalMilestones > 0 ? (deal.milestone / deal.totalMilestones) * 100 : 0;
  const milestoneAmt = Math.round(deal.amount / deal.totalMilestones);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Header */}
      <div style={{
        background: C.s1,
        border: `1px solid ${C.b0}`,
        borderRadius: 14,
        padding: "20px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
          <Avatar name={deal.creator} color={deal.avatarColor} size={52} />
          <div>
            <div style={{ fontFamily: "var(--font-syne)", fontWeight: 700, fontSize: 16, color: C.white }}>{deal.creator}</div>
            <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: 12, color: C.muted, marginTop: 2 }}>{deal.handle}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4 }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: PLATFORM_DOT[deal.platform] ?? C.dim }} />
              <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: 11, color: C.dim }}>{deal.platform} · {deal.followers}</span>
            </div>
          </div>
        </div>

        <div style={{ fontFamily: "var(--font-dm-sans)", fontSize: 12, color: C.muted, marginBottom: 6 }}>{deal.campaign}</div>
        <div style={{ fontFamily: "var(--font-syne)", fontWeight: 800, fontSize: 28, color: C.white, marginBottom: 12 }}>
          ${deal.amount.toLocaleString()}
        </div>

        {/* Progress bar */}
        <div style={{ height: 6, background: C.b1, borderRadius: 3, overflow: "hidden", marginBottom: 6 }}>
          <div style={{
            height: "100%",
            width: `${progress}%`,
            background: `linear-gradient(90deg, ${C.gold} 0%, #FFD84D 100%)`,
            borderRadius: 3,
            transition: "width 0.6s ease",
          }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: 11, color: C.dim }}>
            {deal.milestone}/{deal.totalMilestones} milestones
          </span>
          <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: 11, color: C.dim }}>
            Due {deal.nextDue}
          </span>
        </div>
      </div>

      {/* Milestones */}
      <div style={{
        background: C.s1,
        border: `1px solid ${C.b0}`,
        borderRadius: 14,
        padding: "16px 20px",
      }}>
        <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: 10, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: C.muted, marginBottom: 14 }}>
          Milestones
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {Array.from({ length: deal.totalMilestones }).map((_, i) => {
            const done = i < deal.milestone;
            const isLast = i === deal.milestone && deal.status === "UNDER_REVIEW";
            return (
              <div key={i} style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "10px 12px",
                background: done ? C.greenLo : isLast ? C.orangeLo : C.s2,
                border: `1px solid ${done ? "rgba(34,197,94,0.2)" : isLast ? "rgba(251,146,60,0.25)" : C.b1}`,
                borderRadius: 8,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{
                    width: 20, height: 20, borderRadius: "50%",
                    background: done ? C.green : isLast ? C.orange : C.b2,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 10, color: done ? "#fff" : isLast ? "#fff" : C.dim,
                    fontFamily: "var(--font-dm-mono)",
                  }}>
                    {done ? "✓" : i + 1}
                  </div>
                  <div>
                    <div style={{ fontFamily: "var(--font-dm-sans)", fontSize: 13, color: done ? C.green : isLast ? C.orange : C.white }}>
                      Milestone {i + 1}
                    </div>
                    <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: 11, color: C.muted }}>
                      ${milestoneAmt.toLocaleString()}
                    </div>
                  </div>
                </div>
                {isLast && (
                  <div style={{ display: "flex", gap: 8 }}>
                    <button style={{
                      padding: "5px 12px", borderRadius: 6, border: "none",
                      background: C.green, color: "#fff",
                      fontFamily: "var(--font-dm-mono)", fontSize: 11, cursor: "pointer",
                    }}>Approve</button>
                    <button style={{
                      padding: "5px 12px", borderRadius: 6,
                      border: `1px solid ${C.redLo}`, background: "transparent", color: C.red,
                      fontFamily: "var(--font-dm-mono)", fontSize: 11, cursor: "pointer",
                    }}>Dispute</button>
                  </div>
                )}
                {done && (
                  <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: 11, color: C.green }}>Released</span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ActivityFeed() {
  return (
    <div style={{
      background: C.s1,
      border: `1px solid ${C.b0}`,
      borderRadius: 14,
      padding: "16px 20px",
    }}>
      <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: 10, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: C.muted, marginBottom: 14 }}>
        Recent Activity
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {ACTIVITY.map((a, i) => (
          <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
            <div style={{
              width: 24, height: 24, borderRadius: "50%",
              background: a.color + "18",
              border: `1px solid ${a.color}44`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 11, color: a.color, flexShrink: 0, marginTop: 1,
            }}>
              {a.icon}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: "var(--font-dm-sans)", fontSize: 12, color: C.white, lineHeight: 1.4 }}>{a.label}</div>
              <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: 10, color: C.muted, marginTop: 2 }}>{a.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DashboardView({ onNewDeal }: { onNewDeal: () => void }) {
  const [selectedDeal, setSelectedDeal] = useState<Deal>(DEALS[0]);

  const totalEscrow = DEALS.filter(d => d.status === "IN_ESCROW" || d.status === "FUNDED")
    .reduce((s, d) => s + d.amount, 0);
  const activeDeals = DEALS.filter(d => ["FUNDED", "IN_ESCROW", "UNDER_REVIEW"].includes(d.status)).length;
  const completedDeals = CREATORS.reduce((s, c) => s + c.deals.filter(d => d.status === "COMPLETED").length, 0);
  const creatorsPaid = CREATORS.filter(c => c.totalPaid > 0).length;

  return (
    <div style={{ padding: "24px 32px" }}>
      {/* KPI Bar */}
      <div style={{ display: "flex", gap: 16, marginBottom: 28, flexWrap: "wrap" }}>
        {/* Hero card */}
        <StatCard
          label="Avg. Time to Pay"
          flex={1.3}
          highlight
          accent={C.gold}
          value={
            <span style={{ fontFamily: "var(--font-syne)", fontWeight: 800, fontSize: 32, color: C.gold }}>2.1 days</span>
          }
          sub={
            <span>
              <span style={{ textDecoration: "line-through", color: C.muted }}>52 days</span>
              <span style={{ color: C.dim }}> industry average</span>
            </span>
          }
        />
        <StatCard
          label="Total in Escrow"
          flex={1}
          accent={C.green}
          value={<AnimatedDollar target={totalEscrow} />}
          sub={<span style={{ color: C.green }}>↑ 24% this month</span>}
        />
        <StatCard
          label="Pending Release"
          flex={1}
          accent={C.orange}
          value="$2,834"
          sub="1 deal awaiting review"
        />
        <StatCard
          label="Active Deals"
          flex={1}
          value={<AnimatedNumber target={activeDeals} />}
          sub="across 3 creators"
        />
        <StatCard
          label="Deals Closed"
          flex={1}
          accent={C.green}
          value={<AnimatedNumber target={completedDeals} />}
          sub={<span style={{ color: C.green }}>↑ 3 this quarter</span>}
        />
        <StatCard
          label="Creators Paid"
          flex={1}
          accent={C.blue}
          value={<AnimatedNumber target={creatorsPaid} />}
          sub={<span style={{ color: C.blue }}>this quarter</span>}
        />
      </div>

      {/* Main grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 20 }}>
        {/* Left column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Chart */}
          <div style={{
            background: C.s1,
            border: `1px solid ${C.b0}`,
            borderRadius: 14,
            padding: "20px",
          }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
              <div>
                <div style={{ fontFamily: "var(--font-syne)", fontWeight: 700, fontSize: 15, color: C.white }}>Escrow Flow</div>
                <div style={{ fontFamily: "var(--font-dm-sans)", fontSize: 12, color: C.muted, marginTop: 2 }}>Oct 2024 – Mar 2025 · $K</div>
              </div>
              <span style={{
                fontFamily: "var(--font-dm-mono)", fontSize: 11, color: C.green,
                background: C.greenLo, padding: "3px 10px", borderRadius: 6,
              }}>↑ 24% MoM</span>
            </div>
            <AreaSparkline data={CHART_DATA} />
          </div>

          {/* Active Deals */}
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <div style={{ fontFamily: "var(--font-syne)", fontWeight: 700, fontSize: 15, color: C.white }}>Active Deals</div>
              <button
                onClick={onNewDeal}
                style={{
                  display: "flex", alignItems: "center", gap: 6,
                  background: C.gold, color: C.bg,
                  fontFamily: "var(--font-dm-mono)", fontWeight: 600, fontSize: 12,
                  padding: "7px 16px", borderRadius: 8, border: "none", cursor: "pointer",
                }}
              >
                + New Deal
              </button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {DEALS.map(deal => (
                <DealCard
                  key={deal.id}
                  deal={deal}
                  selected={selectedDeal.id === deal.id}
                  onClick={() => setSelectedDeal(deal)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <DealDetailPanel deal={selectedDeal} />
          <ActivityFeed />
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [showModal, setShowModal] = useState(false);

  return (
    <div style={{ minHeight: "100vh", background: C.bg }}>
      {/* Top Nav */}
      <nav style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: C.s1,
        borderBottom: `1px solid ${C.b1}`,
        padding: "0 32px",
        display: "flex",
        alignItems: "center",
        gap: 0,
        height: 58,
      }}>
        <div style={{ marginRight: 40 }}>
          <Logo />
        </div>

        {/* Nav tabs */}
        <div style={{ display: "flex", alignItems: "center", gap: 0, flex: 1 }}>
          {NAV_TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                background: "none",
                border: "none",
                borderBottom: activeTab === tab ? `1.5px solid ${C.gold}` : "1.5px solid transparent",
                padding: "0 16px",
                height: 58,
                cursor: "pointer",
                fontFamily: "var(--font-dm-sans)",
                fontWeight: 500,
                fontSize: 14,
                color: activeTab === tab ? C.white : C.muted,
                transition: "color 0.15s",
                whiteSpace: "nowrap",
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Right side */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: C.green, boxShadow: `0 0 6px ${C.green}` }} />
            <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: 11, color: C.dim }}>Live</span>
          </div>
          <Avatar name="Brand User" color={C.gold} size={32} />
        </div>
      </nav>

      {/* Page Body */}
      {activeTab === "Creators" ? (
        <CreatorsTab onNewDeal={() => setShowModal(true)} />
      ) : activeTab === "Dashboard" ? (
        <DashboardView onNewDeal={() => setShowModal(true)} />
      ) : (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "calc(100vh - 58px)", flexDirection: "column", gap: 12 }}>
          <div style={{ fontFamily: "var(--font-syne)", fontWeight: 700, fontSize: 22, color: C.white }}>{activeTab}</div>
          <div style={{ fontFamily: "var(--font-dm-sans)", fontSize: 14, color: C.muted }}>Coming soon</div>
        </div>
      )}

      {/* Create Deal Modal */}
      {showModal && <CreateDealModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
