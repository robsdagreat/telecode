"use client";

import { Challenge, UserStore } from "@/types";
import { CHALLENGES } from "@/lib/data/challenges";
import { getLevel, getLevelXP, getTitle, getUnlockedTitles, isStreakAlive, todayStr, XP_PER_LEVEL } from "@/lib/utils";
import { Avatar } from "@/components/ui/Avatar";
import { XPBar } from "@/components/ui/XPBar";
import { StatCard } from "@/components/ui/StatCard";
import { DiffBadge, TagBadge } from "@/components/ui/Badge";

interface HomeScreenProps {
  store: UserStore;
  onChallenge: (c: Challenge) => void;
  dailyChallenge: Challenge;
}

export function HomeScreen({ store, onChallenge, dailyChallenge }: HomeScreenProps) {
  const lvl = getLevel(store.xp);
  const title = getTitle(lvl);
  const alive = isStreakAlive(store.lastDay);
  const unlockedTitles = getUnlockedTitles(lvl);
  const dailyCompleted = store.lastDay === todayStr();

  return (
    <div style={{ minHeight: "100vh", background: "#09090f", fontFamily: "Nunito, sans-serif", paddingBottom: 24 }}>

      {/* Header */}
      <div style={{ background: "linear-gradient(180deg,#1a1040 0%,#09090f 100%)", padding: "20px 20px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
          <Avatar avatar={store.avatar!} size={52} ring />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, color: title.color, fontWeight: 700 }}>{title.label}</div>
            <div style={{ fontSize: 20, fontWeight: 900, color: "#e2e8f0", letterSpacing: -0.5 }}>{store.nickname}</div>
            <div style={{ fontSize: 12, color: "#64748b" }}>
              Level {lvl} · {getLevelXP(store.xp)}/{XP_PER_LEVEL} XP
            </div>
          </div>

          {/* Streak badge */}
          <div style={{
            display: "flex", flexDirection: "column", alignItems: "center",
            background: alive ? "#431407" : "#1a1a2e",
            border: `1px solid ${alive ? "#9a3412" : "#1e1e3a"}`,
            borderRadius: 14, padding: "8px 14px",
          }}>
            <span style={{ fontSize: 22 }}>🔥</span>
            <span style={{ fontSize: 16, fontWeight: 900, color: alive ? "#fb923c" : "#64748b" }}>
              {store.streak}
            </span>
            <span style={{ fontSize: 9, color: "#64748b", fontWeight: 700 }}>STREAK</span>
          </div>
        </div>

        <XPBar xp={store.xp} />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
          <span style={{ fontSize: 11, color: "#64748b" }}>⚡ {store.xp} total XP</span>
          <span style={{ fontSize: 11, color: "#64748b" }}>
            {XP_PER_LEVEL - getLevelXP(store.xp)} XP to next level
          </span>
        </div>
      </div>

      {/* Unlocked titles */}
      {unlockedTitles.length > 1 && (
        <div style={{ padding: "0 20px 16px" }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: "#64748b", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>
            Your Titles
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {unlockedTitles.map((t) => (
              <span key={t.id} style={{
                fontSize: 12, fontWeight: 700, padding: "4px 12px", borderRadius: 99,
                background: `${t.color}22`, color: t.color, border: `1px solid ${t.color}44`,
              }}>
                {t.label}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Stats */}
      <div style={{ display: "flex", gap: 10, padding: "0 20px 20px" }}>
        <StatCard icon="✅" value={store.solved.length} label="Solved" />
        <StatCard icon="📅" value={dailyCompleted ? 1 : 0} label="Today" />
        <StatCard icon="🏆" value={lvl} label="Level" />
      </div>

      {/* Daily challenge */}
      <div style={{ padding: "0 20px 16px" }}>
        <div style={{ fontSize: 11, fontWeight: 800, color: "#64748b", textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>
          Daily Challenge
        </div>
        <div
          onClick={() => onChallenge(dailyChallenge)}
          style={{
            background: "linear-gradient(135deg,#1f1a45,#17132f)",
            border: "1px solid #312e81",
            borderRadius: 16,
            padding: "14px 16px",
            display: "flex",
            alignItems: "center",
            gap: 12,
            cursor: "pointer",
          }}
        >
          <div style={{ fontSize: 28, lineHeight: 1 }}>{dailyChallenge.emoji}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, color: "#a5b4fc", fontWeight: 700, marginBottom: 4 }}>
              {dailyCompleted ? "✅ Completed today" : "🔥 Complete to keep your streak"}
            </div>
            <div style={{ fontSize: 15, fontWeight: 900, color: "#eef2ff" }}>{dailyChallenge.title}</div>
          </div>
          <div style={{ fontSize: 12, fontWeight: 800, color: "#c4b5fd" }}>+{dailyChallenge.xp} XP</div>
        </div>
      </div>

      {/* Challenge list */}
      <div style={{ padding: "0 20px" }}>
        <div style={{ fontSize: 11, fontWeight: 800, color: "#64748b", textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>
          Challenges
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {CHALLENGES.map((c, i) => {
            const done = store.solved.includes(c.id);
            return (
              <div
                key={c.id}
                onClick={() => onChallenge(c)}
                style={{
                  background: "#12121e", border: "1px solid #1e1e3a",
                  borderRadius: 16, padding: "14px 16px",
                  display: "flex", alignItems: "center", gap: 12,
                  cursor: "pointer", opacity: done ? 0.6 : 1,
                  animation: `slideUp 0.4s ${i * 0.04}s both`,
                }}
              >
                <div style={{ fontSize: 28, lineHeight: 1 }}>{c.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", gap: 6, marginBottom: 4 }}>
                    <TagBadge tag={c.tag} />
                    <DiffBadge diff={c.difficulty} />
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: done ? "#64748b" : "#e2e8f0" }}>
                    {c.title}
                  </div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  {done
                    ? <div style={{ fontSize: 20, color: "#4ade80" }}>✓</div>
                    : <div style={{ fontSize: 12, fontWeight: 800, color: "#818cf8" }}>+{c.xp} XP</div>
                  }
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
