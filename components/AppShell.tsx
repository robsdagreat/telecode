"use client";

import { useState } from "react";
import { Challenge } from "@/types";
import { useStore } from "@/lib/hooks/useStore";
import { computeNewStreak, todayStr } from "@/lib/utils";
import { getDailyChallenge } from "@/lib/data/challenges";
import { OnboardingScreen } from "@/components/screens/OnboardingScreen";
import { HomeScreen } from "@/components/screens/HomeScreen";
import { ChallengeScreen } from "@/components/screens/ChallengeScreen";

type Screen = "onboard" | "home" | "challenge";

export function AppShell() {
  const { store, update } = useStore();
  const [screen, setScreen] = useState<Screen>(store.nickname ? "home" : "onboard");
  const [activeChallenge, setActiveChallenge] = useState<Challenge | null>(null);
  const dailyChallenge = getDailyChallenge();

  function handleOnboard(nickname: string, avatar: string) {
    update({ nickname, avatar, xp: 0, solved: [], streak: 0, lastDay: null });
    setScreen("home");
  }

  function handleChallenge(c: Challenge) {
    setActiveChallenge(c);
    setScreen("challenge");
  }

  function handleSolved(c: Challenge, isFirstSolve: boolean) {
    const patch: Partial<typeof store> = {};

    if (isFirstSolve && !store.solved.includes(c.id)) {
      patch.xp = store.xp + c.xp;
      patch.solved = [...store.solved, c.id];
    }

    if (c.id === dailyChallenge.id) {
      patch.streak = computeNewStreak(store);
      patch.lastDay = todayStr();
    }

    if (Object.keys(patch).length > 0) {
      update(patch);
    }
  }

  if (screen === "onboard") {
    return <OnboardingScreen onDone={handleOnboard} />;
  }

  if (screen === "challenge" && activeChallenge) {
    return (
      <ChallengeScreen
        challenge={activeChallenge}
        store={store}
        onBack={() => setScreen("home")}
        onSolved={handleSolved}
      />
    );
  }

  return <HomeScreen store={store} onChallenge={handleChallenge} dailyChallenge={dailyChallenge} />;
}
