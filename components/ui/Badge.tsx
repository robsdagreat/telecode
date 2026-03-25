import { Difficulty, ChallengeTag } from "@/types";
import { DIFF_STYLES, TAG_COLORS } from "@/lib/utils";

export function DiffBadge({ diff }: { diff: Difficulty }) {
  const d = DIFF_STYLES[diff];
  return (
    <span style={{
      fontSize: 10, fontWeight: 800, padding: "3px 9px", borderRadius: 99,
      background: d.bg, color: d.text, border: `1px solid ${d.border}`,
      letterSpacing: 0.5, textTransform: "uppercase",
    }}>
      {d.label}
    </span>
  );
}

export function TagBadge({ tag }: { tag: ChallengeTag }) {
  const color = TAG_COLORS[tag] ?? "#94a3b8";
  return (
    <span style={{
      fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 99,
      background: "#0f172a", color,
      border: `1px solid ${color}44`,
    }}>
      {tag}
    </span>
  );
}
