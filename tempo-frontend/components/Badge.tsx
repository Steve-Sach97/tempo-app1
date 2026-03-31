import { DealStatus, CreatorStatus } from "@/lib/types";
import { C } from "@/lib/tokens";

type AnyStatus = DealStatus | CreatorStatus;

const STATUS_MAP: Record<string, { label: string; color: string; bg: string }> = {
  IN_ESCROW:    { label: "In Escrow",    color: C.blue,   bg: C.blueLo },
  FUNDED:       { label: "Funded",       color: C.green,  bg: C.greenLo },
  UNDER_REVIEW: { label: "Under Review", color: C.orange, bg: C.orangeLo },
  DRAFT:        { label: "Draft",        color: C.dim,    bg: C.b0 },
  COMPLETED:    { label: "Completed",    color: C.green,  bg: C.greenLo },
  DISPUTED:     { label: "Disputed",     color: C.red,    bg: C.redLo },
  ACTIVE:       { label: "Active",       color: C.green,  bg: C.greenLo },
};

interface BadgeProps {
  status: AnyStatus;
}

export default function Badge({ status }: BadgeProps) {
  const s = STATUS_MAP[status] ?? { label: status, color: C.dim, bg: C.b0 };
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "3px 9px",
        borderRadius: 6,
        background: s.bg,
        color: s.color,
        fontFamily: "var(--font-dm-mono)",
        fontSize: 11,
        fontWeight: 500,
        letterSpacing: "0.04em",
        whiteSpace: "nowrap",
      }}
    >
      {s.label}
    </span>
  );
}
