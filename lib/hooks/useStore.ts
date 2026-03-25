"use client";

import { useState, useCallback, useEffect } from "react";
import { UserStore } from "@/types";
import { readJSON, requestPersistentStorage, writeJSON } from "@/lib/storage/deviceStorage";

const STORE_KEY = "telecode_v1";

const DEFAULT_STORE: UserStore = {
  nickname: null,
  avatar: null,
  xp: 0,
  solved: [],
  streak: 0,
  lastDay: null,
  updatedAt: 0,
};

function loadStore(): UserStore {
  if (typeof window === "undefined") return DEFAULT_STORE;
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? { ...DEFAULT_STORE, ...JSON.parse(raw) } : DEFAULT_STORE;
  } catch {
    return DEFAULT_STORE;
  }
}

function persist(data: UserStore): void {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); } catch {}
  void writeJSON(STORE_KEY, data);
}

export function useStore() {
  const [store, setStore] = useState<UserStore>(loadStore);

  useEffect(() => {
    void requestPersistentStorage();

    let alive = true;
    void readJSON<UserStore>(STORE_KEY).then((stored) => {
      if (!alive || !stored) return;
      setStore((prev) => {
        const next = { ...DEFAULT_STORE, ...stored };
        return next.updatedAt > prev.updatedAt ? next : prev;
      });
    });

    return () => {
      alive = false;
    };
  }, []);

  const update = useCallback((partial: Partial<UserStore>) => {
    setStore((prev) => {
      const next = { ...prev, ...partial, updatedAt: Date.now() };
      persist(next);
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    const next = { ...DEFAULT_STORE, updatedAt: Date.now() };
    persist(next);
    setStore(next);
  }, []);

  return { store, update, reset } as const;
}
