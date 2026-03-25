"use client";

interface KeyboardToggleProps {
  useCodeKb: boolean;
  onToggle: (val: boolean) => void;
}

export function KeyboardToggle({ useCodeKb, onToggle }: KeyboardToggleProps) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 16px 4px" }}>
      <span style={{ fontSize: 11, color: "#64748b", fontWeight: 700 }}>Keyboard:</span>
      {[
        { val: true,  label: "⌨️ Code" },
        { val: false, label: "📱 Normal" },
      ].map(({ val, label }) => (
        <button
          key={label}
          onClick={() => onToggle(val)}
          style={{
            background: useCodeKb === val ? "#6366f133" : "#12121e",
            border: `1px solid ${useCodeKb === val ? "#6366f1" : "#1e1e3a"}`,
            borderRadius: 99,
            color: useCodeKb === val ? "#818cf8" : "#64748b",
            fontSize: 12, fontWeight: 700,
            padding: "5px 14px",
            cursor: "pointer",
            fontFamily: "Nunito, sans-serif",
            transition: "all 0.15s",
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
