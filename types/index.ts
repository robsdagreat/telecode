// ─── Challenge ────────────────────────────────────────────────────────────────

export type Difficulty = "easy" | "medium" | "hard";
export type ChallengeTag = "JS" | "Classic" | "Strings" | "Arrays" | "Algo" | "Python";

export interface TestCase {
  i: string; // display input
  e: string; // display expected output
}

export interface Challenge {
  id: number;
  emoji: string;
  title: string;
  tag: ChallengeTag;
  difficulty: Difficulty;
  xp: number;
  desc: string;
  hint: string;
  code: string; // starter code shown in editor
  testFn: (fn: (...args: unknown[]) => unknown) => boolean;
  tests: TestCase[];
}

// ─── User Store ───────────────────────────────────────────────────────────────

export interface UserStore {
  nickname: string | null;
  avatar: string | null;
  xp: number;
  solved: number[];  // challenge IDs
  streak: number;
  lastDay: string | null; // "YYYY-MM-DD"
  updatedAt: number;
}

// ─── Title / Level ────────────────────────────────────────────────────────────

export interface Title {
  id: string;
  label: string;
  minLvl: number;
  color: string;
}

// ─── Code Runner ──────────────────────────────────────────────────────────────

export type RunResult =
  | { ok: true; err: null }
  | { ok: false; err: string };
