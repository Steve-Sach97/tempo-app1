// ui-ux-pro-max: Fintech/Crypto palette — gold trust + navy depth + purple tech
// Base grounded in #0F172A (navy) family per the Financial Dashboard recommendation
export const C = {
  // Backgrounds — navy depth scale (ui-ux-pro-max: #020617 → #0F172A → #1E293B)
  bg:       "#080C14",   // near-black with navy undertone (richer than pure #0E1016)
  s1:       "#0F172A",   // card surface — Financial Dashboard primary bg
  s2:       "#1E293B",   // elevated surface — Financial Dashboard secondary
  s3:       "#273347",   // active/selected — deeper navy tint

  // Border alphas
  b0:       "rgba(255,255,255,0.05)",
  b1:       "rgba(255,255,255,0.09)",
  b2:       "rgba(255,255,255,0.15)",

  // Gold — trust signal (ui-ux-pro-max Fintech/Crypto primary: #F59E0B, amber)
  gold:     "#F5C000",   // keep Tempo's signature gold (close to amber, more saturated)
  goldLo:   "rgba(245,192,0,0.10)",
  goldBdr:  "rgba(245,192,0,0.28)",

  // Foreground
  white:    "#F8FAFC",   // ui-ux-pro-max foreground — slightly warm off-white vs pure white
  muted:    "#64748B",   // ui-ux-pro-max slate-500 — muted text
  dim:      "#94A3B8",   // ui-ux-pro-max slate-400 — secondary text

  // Semantic colors — Financial Dashboard variance system
  green:    "#22C55E",   // profit / positive indicator (exact match from repo)
  greenLo:  "rgba(34,197,94,0.12)",
  blue:     "#60A5FA",
  blueLo:   "rgba(96,165,250,0.12)",
  orange:   "#FB923C",
  orangeLo: "rgba(251,146,60,0.12)",
  red:      "#EF4444",   // loss / negative indicator (repo: #EF4444, sharper than #F87171)
  redLo:    "rgba(239,68,68,0.12)",

  // ui-ux-pro-max bonus: purple tech accent for advanced features
  purple:   "#8B5CF6",
  purpleLo: "rgba(139,92,246,0.12)",

  // Glassmorphism surface (for modal, overlays)
  glass:    "rgba(15,23,42,0.75)",
  glassBdr: "rgba(255,255,255,0.08)",
};
