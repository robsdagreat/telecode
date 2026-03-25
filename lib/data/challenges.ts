import challengesData from "@/lib/data/challenges.json";
import { Challenge, ChallengeTag, Difficulty, TestCase } from "@/types";

interface ValidatorCase {
  args: unknown[];
  expected: unknown;
}

interface ChallengeRecord {
  id: number;
  emoji: string;
  title: string;
  tag: ChallengeTag;
  difficulty: Difficulty;
  xp: number;
  desc: string;
  hint: string;
  code: string;
  tests: TestCase[];
  validatorCases: ValidatorCase[];
}

function deepEqual(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true;

  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((item, i) => deepEqual(item, b[i]));
  }

  if (a && b && typeof a === "object" && typeof b === "object") {
    const aObj = a as Record<string, unknown>;
    const bObj = b as Record<string, unknown>;
    const aKeys = Object.keys(aObj);
    const bKeys = Object.keys(bObj);
    if (aKeys.length !== bKeys.length) return false;
    return aKeys.every((k) => deepEqual(aObj[k], bObj[k]));
  }

  return false;
}

function buildTestFn(cases: ValidatorCase[]) {
  return (fn: (...args: unknown[]) => unknown) => {
    try {
      return cases.every(({ args, expected }) => deepEqual(fn(...args), expected));
    } catch {
      return false;
    }
  };
}

const RAW_CHALLENGES = challengesData as ChallengeRecord[];

const ALL_CHALLENGES: Challenge[] = RAW_CHALLENGES.map(({ validatorCases, ...challenge }) => ({
  ...challenge,
  testFn: buildTestFn(validatorCases),
}));

export function getAllChallenges(): Challenge[] {
  return ALL_CHALLENGES;
}

export function getChallengeById(id: number): Challenge | undefined {
  return ALL_CHALLENGES.find((c) => c.id === id);
}

export function getRandomChallenge(excludedIds: number[] = []): Challenge | null {
  const pool = ALL_CHALLENGES.filter((c) => !excludedIds.includes(c.id));
  if (pool.length === 0) return null;
  const index = Math.floor(Math.random() * pool.length);
  return pool[index];
}

export function getDailyChallenge(date = new Date()): Challenge {
  const utcDayIndex = Math.floor(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) / 86_400_000);
  return ALL_CHALLENGES[utcDayIndex % ALL_CHALLENGES.length];
}

export const CHALLENGES = getAllChallenges();
