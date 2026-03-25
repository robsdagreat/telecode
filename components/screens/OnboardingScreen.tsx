"use client";

import { useState } from "react";
import { AVATARS } from "@/lib/data/titles";

interface OnboardingScreenProps {
  onDone: (nickname: string, avatar: string) => void;
}

export function OnboardingScreen({ onDone }: OnboardingScreenProps) {
  const [step, setStep] = useState(0);
  const [nick, setNick] = useState("");
  const [av, setAv] = useState<string | null>(null);
  const [err, setErr] = useState("");

  function next() {
    if (step === 0) {
      const clean = nick.trim();
      if (clean.length < 2) { setErr("At least 2 characters!"); return; }
      if (clean.length > 16) { setErr("Max 16 characters."); return; }
      setErr(""); setStep(1);
    } else {
      if (!av) { setErr("Pick an avatar!"); return; }
      onDone(nick.trim(), av);
    }
  }

  return (
    <div style={{
      minHeight: "100vh", background: "#09090f",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: 24, fontFamily: "Nunito, sans-serif",
    }}>
      {/* Logo */}
      <div style={{ textAlign: "center", marginBottom: 40, animation: "pop 0.35s cubic-bezier(.34,1.56,.64,1) both" }}>
        <div style={{ fontSize: 56, marginBottom: 8 }}>{"</>"}</div>
        <div style={{ fontSize: 28, fontWeight: 900, color: "#e2e8f0", letterSpacing: -1 }}>Telecode</div>
        <div style={{ fontSize: 14, color: "#64748b", marginTop: 4 }}>Level up, one challenge at a time</div>
      </div>

      {/* Step 0 — nickname */}
      {step === 0 && (
        <div style={{ width: "100%", maxWidth: 360, animation: "slideUp 0.4s cubic-bezier(.22,1,.36,1) both" }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#e2e8f0", marginBottom: 8 }}>
            What should we call you?
          </div>
          <input
            autoFocus
            value={nick}
            onChange={(e) => { setNick(e.target.value); setErr(""); }}
            onKeyDown={(e) => e.key === "Enter" && next()}
            placeholder="Your nickname…"
            maxLength={16}
            style={{
              width: "100%", padding: "14px 16px", borderRadius: 14,
              background: "#1a1a2e",
              border: `2px solid ${err ? "#f87171" : "#1e1e3a"}`,
              color: "#e2e8f0", fontSize: 18,
              fontFamily: "Nunito, sans-serif", fontWeight: 700,
              outline: "none", transition: "border 0.2s",
            }}
          />
          {err && <div style={{ color: "#f87171", fontSize: 12, marginTop: 6 }}>{err}</div>}
          <div style={{ color: "#64748b", fontSize: 12, marginTop: 6 }}>{nick.trim().length}/16</div>
        </div>
      )}

      {/* Step 1 — avatar */}
      {step === 1 && (
        <div style={{ width: "100%", maxWidth: 360, animation: "slideUp 0.4s cubic-bezier(.22,1,.36,1) both" }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#e2e8f0", marginBottom: 16 }}>
            Pick your avatar
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 10, marginBottom: 16 }}>
            {AVATARS.map((a) => (
              <button
                key={a}
                onClick={() => { setAv(a); setErr(""); }}
                style={{
                  fontSize: 28, background: av === a ? "#6366f133" : "#1a1a2e",
                  border: `2px solid ${av === a ? "#6366f1" : "#1e1e3a"}`,
                  borderRadius: 14, padding: "10px 0", cursor: "pointer",
                  transition: "all 0.15s",
                  transform: av === a ? "scale(1.1)" : "scale(1)",
                  boxShadow: av === a ? "0 0 16px #6366f166" : "none",
                }}
              >{a}</button>
            ))}
          </div>
          {err && <div style={{ color: "#f87171", fontSize: 12, marginBottom: 8 }}>{err}</div>}
        </div>
      )}

      {/* CTA */}
      <button
        onClick={next}
        style={{
          marginTop: 28, width: "100%", maxWidth: 360, padding: "16px",
          background: "linear-gradient(135deg,#6366f1,#7c3aed)",
          border: "none", borderRadius: 16, color: "#fff",
          fontSize: 16, fontWeight: 800, fontFamily: "Nunito, sans-serif",
          cursor: "pointer", boxShadow: "0 8px 24px #6366f155", letterSpacing: 0.3,
        }}
      >
        {step === 0 ? "Continue →" : "Let's Go! 🚀"}
      </button>

      {/* Step dots */}
      <div style={{ display: "flex", gap: 8, marginTop: 24 }}>
        {[0, 1].map((i) => (
          <div key={i} style={{
            width: step === i ? 24 : 8, height: 8, borderRadius: 99,
            background: step === i ? "#6366f1" : "#1e1e3a",
            transition: "all 0.3s",
          }} />
        ))}
      </div>
    </div>
  );
}
