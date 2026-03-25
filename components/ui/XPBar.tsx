import { getXPPercent } from "@/lib/utils";

interface XPBarProps {
  xp: number;
  animate?: boolean;
}

export function XPBar({ xp, animate = true }: XPBarProps) {
  const pct = getXPPercent(xp);
  return (
    <div style={{ height: 8, background: "#1e1e3a", borderRadius: 99, overflow: "hidden" }}>
      <div style={{
        height: "100%",
        width: `${pct}%`,
        background: "linear-gradient(90deg,#6366f1,#818cf8)",
        borderRadius: 99,
        boxShadow: "0 0 10px #6366f188",
        transition: animate ? "width 0.8s cubic-bezier(.22,1,.36,1)" : "none",
      }} />
    </div>
  );
}
