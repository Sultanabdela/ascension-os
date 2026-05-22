"use client";

import { useMemo } from "react";
import { Flame, RefreshCw } from "lucide-react";
import { QuestCard } from "@/components/quests/QuestCard";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { NeonButton } from "@/components/ui/NeonButton";
import { useGameStore } from "@/lib/store/game-store";
import type { QuestCategory } from "@/lib/types";

const categories: { key: QuestCategory | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "morning", label: "Morning" },
  { key: "class", label: "Class" },
  { key: "study", label: "Study" },
  { key: "health", label: "Health" },
  { key: "boss", label: "Boss" },
];

export default function QuestsPage() {
  const quests = useGameStore((s) => s.quests);
  const user = useGameStore((s) => s.user);
  const applyPenalty = useGameStore((s) => s.applyPenalty);
  const refresh = useGameStore((s) => s.refreshDailyQuests);

  const completed = quests.filter((q) => q.completed).length;
  const totalXp = quests.filter((q) => q.completed).reduce((s, q) => s + q.xpReward, 0);

  const grouped = useMemo(() => {
    const g: Record<string, typeof quests> = {};
    for (const c of ["morning", "class", "study", "health", "boss"]) {
      g[c] = quests.filter((q) => q.category === c);
    }
    return g;
  }, [quests]);

  return (
    <div className="space-y-6 max-w-3xl">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[10px] tracking-[0.4em] text-cyan-500/60 font-mono">DAILY MISSIONS</p>
          <h1 className="text-2xl font-bold text-white">Quest Log</h1>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Flame className="text-orange-400" size={16} />
          <span className="text-orange-400 font-mono">{user?.streak ?? 0} streak</span>
          <span className="text-slate-600">·</span>
          <span className="text-cyan-400 font-mono">
            {completed}/{quests.length} · +{totalXp} XP today
          </span>
        </div>
      </header>

      <GlassPanel>
        <div className="flex flex-wrap gap-4 justify-between items-center">
          <div>
            <p className="text-xs text-slate-500">Combo multiplier</p>
            <p className="text-2xl font-bold text-purple-400">×{user?.comboMultiplier.toFixed(2)}</p>
          </div>
          <NeonButton variant="ghost" onClick={() => refresh()}>
            <RefreshCw size={14} /> Sync Quests
          </NeonButton>
        </div>
        <div className="h-2 bg-slate-900 rounded-full mt-3 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 transition-all"
            style={{ width: `${(completed / quests.length) * 100}%` }}
          />
        </div>
      </GlassPanel>

      {Object.entries(grouped).map(([cat, list]) =>
        list.length > 0 ? (
          <section key={cat}>
            <h2 className="text-xs tracking-[0.3em] text-slate-500 font-mono uppercase mb-3 flex items-center gap-2">
              {cat === "boss" && <span className="text-red-400 animate-pulse">⚔</span>}
              {cat} protocol
            </h2>
            <div className="space-y-2">
              {list.map((q, i) => (
                <QuestCard key={q.id} quest={q} index={i} />
              ))}
            </div>
          </section>
        ) : null
      )}

      <GlassPanel glow="magenta" className="border-red-500/20">
        <p className="text-xs text-red-400/80 font-mono mb-3">◆ PENALTY ZONE</p>
        <div className="flex flex-wrap gap-2">
          <NeonButton variant="danger" onClick={() => applyPenalty("oversleep")}>
            Overslept
          </NeonButton>
          <NeonButton variant="danger" onClick={() => applyPenalty("skipStudy")}>
            Skipped Study
          </NeonButton>
          <NeonButton variant="danger" onClick={() => applyPenalty("socialMedia")}>
            Social Media
          </NeonButton>
        </div>
      </GlassPanel>
    </div>
  );
}
