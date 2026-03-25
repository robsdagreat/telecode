import { Title, RunResult, UserStore } from "@/types";
import { TITLES } from "@/lib/data/titles";

// ─── Constants ────────────────────────────────────────────────────────────────

export const XP_PER_LEVEL = 300;

// ─── XP / Level ───────────────────────────────────────────────────────────────

export function getLevel(xp: number): number {
  return Math.floor(xp / XP_PER_LEVEL) + 1;
}

export function getLevelXP(xp: number): number {
  return xp % XP_PER_LEVEL;
}

export function getXPPercent(xp: number): number {
  return (getLevelXP(xp) / XP_PER_LEVEL) * 100;
}

// ─── Titles ───────────────────────────────────────────────────────────────────

export function getTitle(lvl: number): Title {
  return [...TITLES].reverse().find((t) => lvl >= t.minLvl) ?? TITLES[0];
}

export function getUnlockedTitles(lvl: number): Title[] {
  return TITLES.filter((t) => lvl >= t.minLvl);
}

// ─── Date / Streak ────────────────────────────────────────────────────────────

export function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

export function yesterdayStr(): string {
  return new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
}

export function isStreakAlive(lastDay: string | null): boolean {
  if (!lastDay) return false;
  return lastDay === todayStr() || lastDay === yesterdayStr();
}

export function computeNewStreak(store: UserStore): number {
  const today = todayStr();
  if (store.lastDay === today) return store.streak;
  if (store.lastDay === yesterdayStr()) return store.streak + 1;
  return 1;
}

// ─── Code Runner ──────────────────────────────────────────────────────────────

export function runUserCode(
  src: string,
  testFn: (fn: (...args: unknown[]) => unknown) => boolean
): RunResult {
  try {
    const match = src.match(/function\s+(\w+)/);
    if (!match) return { ok: false, err: "No function found in your code." };
    const name = match[1];
    // eslint-disable-next-line no-new-func
    const fn = new Function(`${src}; return ${name};`)() as (...args: unknown[]) => unknown;
    if (typeof fn !== "function") return { ok: false, err: "Couldn't extract your function." };
    const passed = testFn(fn);
    return passed
      ? { ok: true, err: null }
      : { ok: false, err: "Tests failed — check your logic!" };
  } catch (e) {
    return { ok: false, err: (e as Error).message };
  }
}

// ─── Style Maps ───────────────────────────────────────────────────────────────

export const DIFF_STYLES = {
  easy:   { label: "Easy",   bg: "#052e16", text: "#4ade80", border: "#166534" },
  medium: { label: "Medium", bg: "#431407", text: "#fb923c", border: "#9a3412" },
  hard:   { label: "Hard",   bg: "#3b0764", text: "#c084fc", border: "#7e22ce" },
} as const;

export const TAG_COLORS: Record<string, string> = {
  JS:      "#facc15",
  Classic: "#38bdf8",
  Strings: "#f472b6",
  Arrays:  "#34d399",
  Algo:    "#c084fc",
  Python:  "#60a5fa",
};
