"use client";

import { useEffect } from "react";
import { requestPersistentStorage } from "@/lib/storage/deviceStorage";

export function PWARegister() {
  useEffect(() => {
    void requestPersistentStorage();

    if (!("serviceWorker" in navigator)) return;

    const register = async () => {
      try {
        await navigator.serviceWorker.register("/sw.js", { scope: "/" });
      } catch {
        // ignore registration failures in unsupported contexts
      }
    };

    void register();
  }, []);

  return null;
}
