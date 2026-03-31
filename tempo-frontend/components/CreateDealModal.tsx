"use client";

import { useState } from "react";
import { C } from "@/lib/tokens";

const PLATFORMS = ["Instagram", "YouTube", "TikTok", "Twitter/X"];
const MILESTONE_OPTIONS = [1, 2, 3, 4];
const TEMPO_FEE_RATE = 0.0175;

interface Props {
  onClose: () => void;
}

export default function CreateDealModal({ onClose }: Props) {
  const [step, setStep] = useState(1);

  // Step 1 fields
  const [handle, setHandle] = useState("");
  const [campaign, setCampaign] = useState("");
  const [platform, setPlatform] = useState("Instagram");

  // Step 2 fields
  const [amount, setAmount] = useState("");
  const [milestones, setMilestones] = useState(3);

  const amountNum = parseFloat(amount.replace(/[^0-9.]/g, "")) || 0;
  const tempoFee = amountNum * TEMPO_FEE_RATE;
  const milestoneAmt = amountNum > 0 ? (amountNum - tempoFee) / milestones : 0;

  const canNext1 = handle.trim().length > 0 && campaign.trim().length > 0;
  const canNext2 = amountNum > 0;

  function handleBackdropClick(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === e.currentTarget) onClose();
  }

  return (
    <div
      onClick={handleBackdropClick}
      style={{
        position: "fixed",
        inset: 0,
        // ui-ux-pro-max: Glassmorphism — deep navy blur overlay
        background: "rgba(8,12,20,0.80)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          // ui-ux-pro-max: Glassmorphism modal — translucent navy surface
          background: C.glass,
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: `1px solid ${C.glassBdr}`,
          borderRadius: 20,
          width: 520,
          maxWidth: "calc(100vw - 40px)",
          overflow: "hidden",
          boxShadow: `0 32px 96px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04), inset 0 1px 0 rgba(255,255,255,0.06)`,
        }}
      >
        {/* Gold progress bar */}
        <div style={{ height: 3, background: C.b0 }}>
          <div style={{
            height: "100%",
            width: `${(step / 3) * 100}%`,
            background: C.gold,
            transition: "width 0.35s ease",
          }} />
        </div>

        {/* Header */}
        <div style={{
          padding: "20px 24px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: `1px solid ${C.b0}`,
        }}>
          <div>
            <div style={{ fontFamily: "var(--font-syne)", fontWeight: 700, fontSize: 17, color: C.white }}>
              {step === 1 ? "New Deal — Creator" : step === 2 ? "Deal Terms" : "Review & Confirm"}
            </div>
            <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: 11, color: C.muted, marginTop: 3 }}>
              Step {step} of 3
            </div>
          </div>
          <button
            onClick={onClose}
            style={{ background: "none", border: "none", color: C.dim, cursor: "pointer", fontSize: 20, lineHeight: 1, padding: 4 }}
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: "24px" }}>
          {step === 1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div>
                <label style={{ display: "block", fontFamily: "var(--font-dm-mono)", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: C.muted, marginBottom: 7 }}>
                  Creator Handle
                </label>
                <input
                  value={handle}
                  onChange={e => setHandle(e.target.value)}
                  placeholder="@handle"
                  style={{
                    width: "100%",
                    background: C.s2,
                    border: `1px solid ${C.b1}`,
                    borderRadius: 8,
                    padding: "10px 14px",
                    color: C.white,
                    fontFamily: "var(--font-dm-mono)",
                    fontSize: 14,
                    outline: "none",
                  }}
                />
              </div>

              <div>
                <label style={{ display: "block", fontFamily: "var(--font-dm-mono)", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: C.muted, marginBottom: 7 }}>
                  Campaign Name
                </label>
                <input
                  value={campaign}
                  onChange={e => setCampaign(e.target.value)}
                  placeholder="e.g. Summer Launch 2025"
                  style={{
                    width: "100%",
                    background: C.s2,
                    border: `1px solid ${C.b1}`,
                    borderRadius: 8,
                    padding: "10px 14px",
                    color: C.white,
                    fontFamily: "var(--font-dm-sans)",
                    fontSize: 14,
                    outline: "none",
                  }}
                />
              </div>

              <div>
                <label style={{ display: "block", fontFamily: "var(--font-dm-mono)", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: C.muted, marginBottom: 7 }}>
                  Platform
                </label>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {PLATFORMS.map(p => (
                    <button
                      key={p}
                      onClick={() => setPlatform(p)}
                      style={{
                        padding: "7px 16px",
                        borderRadius: 8,
                        border: platform === p ? `1px solid ${C.goldBdr}` : `1px solid ${C.b1}`,
                        background: platform === p ? C.goldLo : C.s2,
                        color: platform === p ? C.gold : C.dim,
                        fontFamily: "var(--font-dm-mono)",
                        fontSize: 12,
                        cursor: "pointer",
                        transition: "all 0.15s",
                      }}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div>
                <label style={{ display: "block", fontFamily: "var(--font-dm-mono)", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: C.muted, marginBottom: 7 }}>
                  Deal Amount (USD)
                </label>
                <div style={{ position: "relative" }}>
                  <span style={{
                    position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)",
                    fontFamily: "var(--font-dm-mono)", fontSize: 22, color: C.dim,
                  }}>$</span>
                  <input
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    placeholder="0"
                    style={{
                      width: "100%",
                      background: C.s2,
                      border: `1px solid ${C.b1}`,
                      borderRadius: 8,
                      padding: "14px 14px 14px 32px",
                      color: C.white,
                      fontFamily: "var(--font-dm-mono)",
                      fontSize: 28,
                      fontWeight: 600,
                      outline: "none",
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: "block", fontFamily: "var(--font-dm-mono)", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: C.muted, marginBottom: 7 }}>
                  Milestones
                </label>
                <div style={{ display: "flex", gap: 8 }}>
                  {MILESTONE_OPTIONS.map(n => (
                    <button
                      key={n}
                      onClick={() => setMilestones(n)}
                      style={{
                        width: 52, height: 40,
                        borderRadius: 8,
                        border: milestones === n ? `1px solid ${C.goldBdr}` : `1px solid ${C.b1}`,
                        background: milestones === n ? C.goldLo : C.s2,
                        color: milestones === n ? C.gold : C.dim,
                        fontFamily: "var(--font-dm-mono)", fontSize: 14, fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              {/* Live payout calculator */}
              {amountNum > 0 && (
                <div style={{
                  background: C.s2,
                  border: `1px solid ${C.b1}`,
                  borderRadius: 10,
                  padding: "14px 16px",
                  display: "flex", flexDirection: "column", gap: 8,
                }}>
                  <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: C.muted, marginBottom: 4 }}>
                    Payout Breakdown
                  </div>
                  {Array.from({ length: milestones }).map((_, i) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ fontFamily: "var(--font-dm-sans)", fontSize: 12, color: C.dim }}>Milestone {i + 1}</span>
                      <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: 12, color: C.white }}>${milestoneAmt.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                    </div>
                  ))}
                  <div style={{ borderTop: `1px solid ${C.b1}`, paddingTop: 8, display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontFamily: "var(--font-dm-sans)", fontSize: 12, color: C.muted }}>Tempo fee (1.75%)</span>
                    <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: 12, color: C.orange }}>${tempoFee.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontFamily: "var(--font-dm-sans)", fontSize: 12, fontWeight: 600, color: C.white }}>Creator receives</span>
                    <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: 12, fontWeight: 600, color: C.green }}>${(amountNum - tempoFee).toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {/* Review table */}
              <div style={{
                border: `1px solid ${C.b1}`,
                borderRadius: 10,
                overflow: "hidden",
              }}>
                {[
                  ["Creator", handle],
                  ["Campaign", campaign],
                  ["Platform", platform],
                  ["Amount", `$${amountNum.toLocaleString()}`],
                  ["Milestones", milestones.toString()],
                  ["Tempo Fee", `$${tempoFee.toLocaleString(undefined, { maximumFractionDigits: 0 })} (1.75%)`],
                  ["Creator Payout", `$${(amountNum - tempoFee).toLocaleString(undefined, { maximumFractionDigits: 0 })}`],
                ].map(([key, val], i) => (
                  <div key={key} style={{
                    display: "flex",
                    padding: "11px 16px",
                    background: i % 2 === 0 ? C.s2 : "transparent",
                    justifyContent: "space-between",
                  }}>
                    <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: 12, color: C.muted }}>{key}</span>
                    <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: 12, color: C.white }}>{val}</span>
                  </div>
                ))}
              </div>

              {/* Info box */}
              <div style={{
                background: C.goldLo,
                border: `1px solid ${C.goldBdr}`,
                borderRadius: 10,
                padding: "12px 16px",
                display: "flex", gap: 10, alignItems: "flex-start",
              }}>
                <span style={{ color: C.gold, fontSize: 16, marginTop: 1 }}>ℹ</span>
                <div style={{ fontFamily: "var(--font-dm-sans)", fontSize: 12, color: C.dim, lineHeight: 1.5 }}>
                  After creation, both parties will sign via <strong style={{ color: C.white }}>DocuSign</strong>. Funds will be locked in escrow until each milestone is approved. Creators are protected by a <strong style={{ color: C.white }}>72-hour auto-release</strong> policy.
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{
          padding: "16px 24px 20px",
          borderTop: `1px solid ${C.b0}`,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}>
          <button
            onClick={() => step > 1 ? setStep(s => s - 1) : onClose()}
            style={{
              background: "none", border: `1px solid ${C.b1}`,
              color: C.dim, padding: "9px 20px", borderRadius: 8,
              fontFamily: "var(--font-dm-mono)", fontSize: 13, cursor: "pointer",
            }}
          >
            {step === 1 ? "Cancel" : "Back"}
          </button>
          <button
            onClick={() => step < 3 ? setStep(s => s + 1) : onClose()}
            disabled={step === 1 ? !canNext1 : step === 2 ? !canNext2 : false}
            style={{
              background: C.gold, color: C.bg,
              border: "none", padding: "9px 24px", borderRadius: 8,
              fontFamily: "var(--font-dm-mono)", fontWeight: 600, fontSize: 13,
              cursor: "pointer",
              opacity: (step === 1 && !canNext1) || (step === 2 && !canNext2) ? 0.5 : 1,
              transition: "opacity 0.15s",
            }}
          >
            {step === 3 ? "Create Deal" : "Next →"}
          </button>
        </div>
      </div>
    </div>
  );
}
