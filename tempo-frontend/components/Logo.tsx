import { C } from "@/lib/tokens";

export default function Logo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      {/* Pulse waveform SVG */}
      <svg width="28" height="22" viewBox="0 0 28 22" fill="none">
        <polyline
          points="0,11 4,11 6,4 8,18 10,2 12,20 14,11 18,11 20,7 22,15 24,11 28,11"
          stroke={C.gold}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
      <span
        style={{
          fontFamily: "var(--font-syne)",
          fontWeight: 800,
          fontSize: 18,
          letterSpacing: "0.12em",
          color: C.white,
          textTransform: "uppercase",
        }}
      >
        TEMPO
      </span>
    </div>
  );
}
