"use client";

import { CODE_KEY_ROWS } from "@/lib/data/keyboard";

interface CodeKeyboardProps {
  onInsert: (text: string) => void;
  onBackspace: () => void;
}

const keyStyle: React.CSSProperties = {
  flex: 1,
  background: "#1a1a2e",
  border: "1px solid #1e1e3a",
  borderRadius: 9,
  color: "#a5b4fc",
  fontSize: 11,
  fontWeight: 700,
  padding: "9px 0",
  cursor: "pointer",
  fontFamily: "'Fira Code', monospace",
  transition: "transform 0.1s, background 0.1s",
  WebkitTapHighlightColor: "transparent",
};

export function CodeKeyboard({ onInsert, onBackspace }: CodeKeyboardProps) {
  const prevent = (e: React.MouseEvent | React.TouchEvent) => e.preventDefault();

  return (
    <div style={{ padding: "4px 10px", display: "flex", flexDirection: "column", gap: 5 }}>
      {CODE_KEY_ROWS.map((row, ri) => (
        <div key={ri} style={{ display: "flex", gap: 4 }}>
          {row.map((key) => (
            <button
              key={key}
              style={keyStyle}
              onMouseDown={(e) => { prevent(e); onInsert(key); }}
              onTouchStart={(e) => { prevent(e); onInsert(key); }}
            >
              {key}
            </button>
          ))}
        </div>
      ))}

      {/* Control row */}
      <div style={{ display: "flex", gap: 4 }}>
        <button
          style={{ ...keyStyle, flex: 2, color: "#64748b", fontFamily: "Nunito, sans-serif" }}
          onMouseDown={(e) => { prevent(e); onInsert("  "); }}
          onTouchStart={(e) => { prevent(e); onInsert("  "); }}
        >
          ⇥ tab
        </button>
        <button
          style={{ ...keyStyle, flex: 2, color: "#64748b", fontFamily: "Nunito, sans-serif" }}
          onMouseDown={(e) => { prevent(e); onInsert("\n"); }}
          onTouchStart={(e) => { prevent(e); onInsert("\n"); }}
        >
          ↵ enter
        </button>
        <button
          style={{ ...keyStyle, flex: 1, color: "#f87171", fontFamily: "Nunito, sans-serif" }}
          onMouseDown={(e) => { prevent(e); onBackspace(); }}
          onTouchStart={(e) => { prevent(e); onBackspace(); }}
        >
          ⌫
        </button>
      </div>
    </div>
  );
}
