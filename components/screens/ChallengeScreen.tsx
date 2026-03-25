"use client";

import { useState } from "react";
import { Challenge, UserStore, RunResult } from "@/types";
import { runUserCode } from "@/lib/utils";
import { useCodeEditor } from "@/lib/hooks/useCodeEditor";
import { DiffBadge, TagBadge } from "@/components/ui/Badge";
import { CodeKeyboard } from "@/components/keyboard/CodeKeyboard";
import { KeyboardToggle } from "@/components/keyboard/KeyboardToggle";

interface ChallengeScreenProps {
  challenge: Challenge;
  store: UserStore;
  onBack: () => void;
  onSolved: (c: Challenge, isFirstSolve: boolean) => void;
}

export function ChallengeScreen({ challenge: c, store, onBack, onSolved }: ChallengeScreenProps) {
  const [code, setCode] = useState(c.code);
  const [useCodeKb, setUseCodeKb] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const [result, setResult] = useState<RunResult | null>(null);
  const [xpFloat, setXpFloat] = useState<string | null>(null);

  const alreadySolved = store.solved.includes(c.id);
  const { textRef, insertAt, backspace, focusEditor } = useCodeEditor(code, setCode);

  function handleToggleKb(val: boolean) {
    setUseCodeKb(val);
    focusEditor();
  }

  function submit() {
    const r = runUserCode(code, c.testFn);
    setResult(r);
    if (r.ok) {
      if (!alreadySolved) {
        setXpFloat(`+${c.xp} XP`);
        setTimeout(() => setXpFloat(null), 1800);
      }
      onSolved(c, !alreadySolved);
    }
  }

  const passed = result?.ok === true;

  return (
    <div style={{
      minHeight: "100vh", background: "#09090f",
      fontFamily: "Nunito, sans-serif",
      display: "flex", flexDirection: "column",
    }}>

      {/* Top bar */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "16px 16px 12px", borderBottom: "1px solid #1e1e3a" }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: "#818cf8", fontSize: 22, cursor: "pointer", padding: "4px 8px" }}>
          ←
        </button>
        <div style={{ fontSize: 20 }}>{c.emoji}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 800, color: "#e2e8f0" }}>{c.title}</div>
          <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
            <TagBadge tag={c.tag} />
            <DiffBadge diff={c.difficulty} />
          </div>
        </div>
        <div style={{
          fontSize: 13, fontWeight: 800, color: "#818cf8",
          background: "#6366f122", border: "1px solid #6366f144",
          borderRadius: 99, padding: "4px 12px",
        }}>
          {alreadySolved ? "✓ done" : `+${c.xp} XP`}
        </div>
      </div>

      {/* Description */}
      <div style={{ padding: "14px 16px 0" }}>
        <div style={{
          background: "#12121e", border: "1px solid #1e1e3a",
          borderRadius: 14, padding: "12px 14px",
          fontSize: 14, color: "#cbd5e1", lineHeight: 1.65,
        }}>
          {c.desc}
        </div>
      </div>

      {/* Test cases */}
      <div style={{ padding: "10px 16px 0", display: "flex", gap: 6, flexWrap: "wrap" }}>
        {c.tests.map((t, i) => (
          <div key={i} style={{
            background: "#0f172a", border: "1px solid #1e1e3a",
            borderRadius: 10, padding: "5px 10px",
            fontSize: 11, color: "#64748b", fontFamily: "'Fira Code', monospace",
          }}>
            <span style={{ color: "#475569" }}>▸ </span>
            <span style={{ color: "#94a3b8" }}>{t.i}</span>
            <span style={{ color: "#475569" }}> → </span>
            <span style={{ color: "#4ade80" }}>{t.e}</span>
          </div>
        ))}
      </div>

      {/* Hint */}
      <div style={{ padding: "10px 16px 0" }}>
        {!showHint
          ? (
            <button onClick={() => setShowHint(true)} style={{
              background: "none", border: "1px dashed #1e1e3a",
              borderRadius: 10, color: "#64748b", fontSize: 12,
              fontWeight: 700, padding: "6px 14px", cursor: "pointer",
              fontFamily: "Nunito, sans-serif",
            }}>
              💡 Show hint
            </button>
          ) : (
            <div style={{
              background: "#1a1a00", border: "1px solid #fbbf2444",
              borderRadius: 10, padding: "8px 12px",
              fontSize: 13, color: "#fbbf24", animation: "fadeIn 0.3s ease",
            }}>
              💡 {c.hint}
            </div>
          )
        }
      </div>

      {/* Result banner */}
      {result && (
        <div style={{
          margin: "10px 16px 0",
          background: passed ? "#052e16" : "#3b0000",
          border: `1px solid ${passed ? "#166534" : "#7f1d1d"}`,
          borderRadius: 12, padding: "10px 14px",
          fontSize: 13, fontWeight: 700,
          color: passed ? "#4ade80" : "#f87171",
          animation: "pop 0.35s cubic-bezier(.34,1.56,.64,1) both",
        }}>
          {passed ? "✅ All tests passed!" : `❌ ${result.err}`}
        </div>
      )}

      {/* Editor */}
      <div style={{ padding: "10px 16px 0", flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
          <span style={{ fontSize: 11, color: "#64748b", fontWeight: 700, fontFamily: "'Fira Code', monospace" }}>
            editor.js
          </span>
          <button onClick={() => { setCode(c.code); setResult(null); }} style={{
            background: "none", border: "none", color: "#64748b",
            fontSize: 12, cursor: "pointer", fontFamily: "Nunito, sans-serif",
          }}>
            ↺ Reset
          </button>
        </div>
        <textarea
          ref={textRef}
          value={code}
          onChange={(e) => { setCode(e.target.value); setResult(null); }}
          spellCheck={false}
          autoCorrect="off"
          autoCapitalize="none"
          inputMode={useCodeKb ? "none" : "text"}
          style={{
            flex: 1, minHeight: 130,
            background: "#0a0a18",
            border: `2px solid ${passed ? "#166534" : result ? "#7f1d1d" : "#1e1e3a"}`,
            borderRadius: 14, padding: "12px 14px",
            color: "#a5b4fc", fontSize: 13,
            fontFamily: "'Fira Code', monospace",
            lineHeight: 1.7, resize: "none", outline: "none",
            caretColor: "#4ade80", transition: "border 0.2s",
          }}
        />
      </div>

      <KeyboardToggle useCodeKb={useCodeKb} onToggle={handleToggleKb} />
      {useCodeKb && <CodeKeyboard onInsert={insertAt} onBackspace={backspace} />}

      {/* Submit */}
      <div style={{ padding: "10px 16px 28px", position: "relative" }}>
        {xpFloat && (
          <div style={{
            position: "absolute", top: -10, left: "50%", transform: "translateX(-50%)",
            fontSize: 20, fontWeight: 900, color: "#fbbf24",
            animation: "floatUp 1.8s ease forwards",
            pointerEvents: "none", zIndex: 10,
            textShadow: "0 0 20px #fbbf24",
          }}>
            {xpFloat}
          </div>
        )}
        <button
          onClick={passed ? onBack : submit}
          style={{
            width: "100%", padding: "16px",
            background: passed
              ? "linear-gradient(135deg,#14532d,#166534)"
              : "linear-gradient(135deg,#6366f1,#7c3aed)",
            border: "none", borderRadius: 16, color: "#fff",
            fontSize: 16, fontWeight: 800, cursor: "pointer",
            fontFamily: "Nunito, sans-serif",
            boxShadow: `0 8px 24px ${passed ? "#4ade8055" : "#6366f155"}`,
            letterSpacing: 0.3, transition: "all 0.3s",
          }}
        >
          {passed ? "✅ Back to challenges →" : "▶ Run & Submit"}
        </button>
      </div>
    </div>
  );
}
