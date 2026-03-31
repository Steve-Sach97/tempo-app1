"use client";

import { C } from "@/lib/tokens";

interface DataPoint {
  m: string;
  e: number;
  r: number;
}

interface AreaSparklineProps {
  data: DataPoint[];
}

const W = 560;
const H = 200;
const PAD = { top: 20, right: 20, bottom: 36, left: 44 };
const chartW = W - PAD.left - PAD.right;
const chartH = H - PAD.top - PAD.bottom;

function buildPath(points: { x: number; y: number }[]): string {
  return points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
}

function buildArea(points: { x: number; y: number }[], bottomY: number): string {
  const line = buildPath(points);
  const first = points[0];
  const last = points[points.length - 1];
  return `${line} L${last.x},${bottomY} L${first.x},${bottomY} Z`;
}

export default function AreaSparkline({ data }: AreaSparklineProps) {
  const maxVal = Math.max(...data.map(d => d.e)) * 1.1;
  const n = data.length;

  const xOf = (i: number) => PAD.left + (i / (n - 1)) * chartW;
  const yOf = (v: number) => PAD.top + chartH - (v / maxVal) * chartH;

  const escrowPts = data.map((d, i) => ({ x: xOf(i), y: yOf(d.e) }));
  const relPts    = data.map((d, i) => ({ x: xOf(i), y: yOf(d.r) }));
  const bottomY   = PAD.top + chartH;

  const yTicks = [0, 10, 20, 30].filter(v => v <= maxVal);

  const lastE = escrowPts[escrowPts.length - 1];
  const lastR = relPts[relPts.length - 1];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width="100%"
      height={H}
      style={{ display: "block", overflow: "visible" }}
    >
      <defs>
        <linearGradient id="grad-escrow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={C.gold}  stopOpacity="0.22" />
          <stop offset="100%" stopColor={C.gold}  stopOpacity="0.01" />
        </linearGradient>
        <linearGradient id="grad-released" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={C.green} stopOpacity="0.18" />
          <stop offset="100%" stopColor={C.green} stopOpacity="0.01" />
        </linearGradient>
      </defs>

      {/* Grid lines */}
      {yTicks.map(v => {
        const y = yOf(v);
        return (
          <g key={v}>
            <line x1={PAD.left} y1={y} x2={PAD.left + chartW} y2={y}
              stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            <text x={PAD.left - 8} y={y + 4} textAnchor="end"
              fill={C.muted} fontSize="10" fontFamily="var(--font-dm-mono)">
              ${v}K
            </text>
          </g>
        );
      })}

      {/* Month labels */}
      {data.map((d, i) => (
        <text key={i} x={xOf(i)} y={H - 6} textAnchor="middle"
          fill={C.muted} fontSize="10" fontFamily="var(--font-dm-mono)">
          {d.m}
        </text>
      ))}

      {/* Areas */}
      <path d={buildArea(escrowPts, bottomY)} fill="url(#grad-escrow)" />
      <path d={buildArea(relPts, bottomY)}    fill="url(#grad-released)" />

      {/* Lines */}
      <path d={buildPath(escrowPts)} fill="none" stroke={C.gold}  strokeWidth="1.8" strokeLinejoin="round" />
      <path d={buildPath(relPts)}    fill="none" stroke={C.green} strokeWidth="1.8" strokeLinejoin="round" />

      {/* End dots — gold */}
      <circle cx={lastE.x} cy={lastE.y} r="6" fill={C.bg} stroke={C.gold} strokeWidth="1.5" opacity="0.4" />
      <circle cx={lastE.x} cy={lastE.y} r="3.5" fill={C.gold} />

      {/* End dots — green */}
      <circle cx={lastR.x} cy={lastR.y} r="6" fill={C.bg} stroke={C.green} strokeWidth="1.5" opacity="0.4" />
      <circle cx={lastR.x} cy={lastR.y} r="3.5" fill={C.green} />

      {/* Legend */}
      <g transform={`translate(${PAD.left}, ${PAD.top - 4})`}>
        <circle cx="6" cy="6" r="4" fill={C.gold} />
        <text x="14" y="10" fill={C.dim} fontSize="10" fontFamily="var(--font-dm-mono)">Escrowed</text>
        <circle cx="86" cy="6" r="4" fill={C.green} />
        <text x="94" y="10" fill={C.dim} fontSize="10" fontFamily="var(--font-dm-mono)">Released</text>
      </g>
    </svg>
  );
}
