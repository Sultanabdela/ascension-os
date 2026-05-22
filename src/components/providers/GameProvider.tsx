"use client";

import { useEffect } from "react";
import { useGameStore } from "@/lib/store/game-store";
import { LevelUpModal } from "@/components/effects/LevelUpModal";
import { SystemAlertStack } from "@/components/effects/SystemAlert";

export function GameProvider({ children }: { children: React.ReactNode }) {
  const refresh = useGameStore((s) => s.refreshDailyQuests);

  useEffect(() => {
    const unsub = useGameStore.persist.onFinishHydration(() => {
      refresh();
    });
    useGameStore.persist.rehydrate();
    return unsub;
  }, [refresh]);

  return (
    <>
      {children}
      <LevelUpModal />
      <SystemAlertStack />
    </>
  );
}
