import { Deal } from "@/lib/types";
import { C } from "@/lib/tokens";
import Avatar from "./Avatar";
import Badge from "./Badge";

const PLATFORM_DOT: Record<string, string> = {
  Instagram: "#E1306C",
  YouTube:   "#FF0000",
  TikTok:    "#69C9D0",
  "Twitter/X": "#1DA1F2",
};

interface DealCardProps {
  deal: Deal;
  selected: boolean;
  onClick: () => void;
}

function MilestonePips({ done, total }: { done: number; total: number }) {
  return (
    <div style={{ display: "flex", gap: 3, alignItems: "center" }}>
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          style={{
            height: 4,
            width: i < done ? 14 : 8,
            borderRadius: 2,
            background: i < done ? C.gold : C.b2,
            transition: "width 0.2s",
          }}
        />
      ))}
    </div>
  );
}

// ui-ux-pro-max: Executive Dashboard — border-left status indicators + glassmorphism-lite
export default function DealCard({ deal, selected, onClick }: DealCardProps) {
  return (
    <div
      onClick={onClick}
      style={{
        background: selected ? `rgba(245,192,0,0.07)` : C.s1,
        border: selected ? `1px solid ${C.goldBdr}` : `1px solid ${C.glassBdr}`,
        borderLeft: selected ? `3px solid ${C.gold}` : `3px solid transparent`,
        borderRadius: 12,
        padding: "14px 16px",
        cursor: "pointer",
        display: "flex",
        gap: 12,
        alignItems: "flex-start",
        transition: "all 0.15s ease",
        boxShadow: selected
          ? `0 4px 20px rgba(0,0,0,0.3), inset 0 1px 0 rgba(245,192,0,0.06)`
          : `0 1px 8px rgba(0,0,0,0.2)`,
      }}
      onMouseEnter={e => {
        if (!selected) {
          (e.currentTarget as HTMLDivElement).style.background = C.s2;
          (e.currentTarget as HTMLDivElement).style.boxShadow = `0 4px 16px rgba(0,0,0,0.3)`;
        }
      }}
      onMouseLeave={e => {
        if (!selected) {
          (e.currentTarget as HTMLDivElement).style.background = C.s1;
          (e.currentTarget as HTMLDivElement).style.boxShadow = `0 1px 8px rgba(0,0,0,0.2)`;
        }
      }}
    >
      <Avatar name={deal.creator} color={deal.avatarColor} size={38} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
            <span style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 600, fontSize: 14, color: C.white, whiteSpace: "nowrap" }}>
              {deal.creator}
            </span>
            <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: 11, color: C.muted }}>{deal.handle}</span>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: PLATFORM_DOT[deal.platform] ?? C.dim, flexShrink: 0 }} />
            <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: 11, color: C.dim }}>{deal.followers}</span>
          </div>
          <span style={{ fontFamily: "var(--font-dm-mono)", fontWeight: 600, fontSize: 14, color: C.white, whiteSpace: "nowrap" }}>
            ${deal.amount.toLocaleString()}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 6, gap: 8 }}>
          <div>
            <span style={{ fontFamily: "var(--font-dm-sans)", fontSize: 12, color: C.dim }}>{deal.campaign}</span>
            <span style={{ fontFamily: "var(--font-dm-sans)", fontSize: 11, color: C.muted, marginLeft: 8 }}>{deal.content}</span>
          </div>
          <Badge status={deal.status} />
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 8 }}>
          <MilestonePips done={deal.milestone} total={deal.totalMilestones} />
          <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: 11, color: C.muted }}>Due {deal.nextDue}</span>
        </div>
      </div>
    </div>
  );
}
