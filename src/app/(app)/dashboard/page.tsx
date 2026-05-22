"use client";

import { StatRadar } from "@/components/ui/StatRadar";
import { GlassPanel } from "@/components/ui/GlassPanel";
import {
  HeroStats,
  QuickStats,
  WeeklyChart,
  UpcomingQuests,
} from "@/components/dashboard/DashboardWidgets";
import { useGameStore } from "@/lib/store/game-store";
import { STAT_LABELS } from "@/lib/constants/game";
import type { StatKey } from "@/lib/types";

export default function DashboardPage() {
  const user = useGameStore((s) => s.user);
  const spendSkill = useGameStore((s) => s.spendSkillPoint);
  const achievements = useGameStore((s) => s.achievements);

  if (!user) return null;

  return (
    <div className="space-y-6 max-w-6xl">
      <header>
        <p className="text-[10px] tracking-[0.4em] text-cyan-500/60 font-mono">COMMAND CENTER</p>
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
      </header>

      <HeroStats />
      <QuickStats />

      <div className="grid lg:grid-cols-2 gap-4">
        <WeeklyChart />
        <GlassPanel delay={0.15}>
          <p className="text-xs tracking-widest text-cyan-500/70 font-mono mb-2">STAT MATRIX</p>
          <StatRadar stats={user.stats} />
          <div className="grid grid-cols-2 gap-2 mt-2">
            {(Object.keys(user.stats) as StatKey[]).map((key) => (
              <div key={key} className="flex justify-between text-xs">
                <span className="text-slate-500">{STAT_LABELS[key]}</span>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-cyan-500/70"
                      style={{ width: `${user.stats[key]}%` }}
                    />
                  </div>
                  <span className="text-cyan-400 font-mono w-6 text-right">{user.stats[key]}</span>
                  {user.skillPoints > 0 && user.stats[key] < 100 && (
                    <button
                      onClick={() => spendSkill(key)}
                      className="text-[10px] text-yellow-400 hover:text-yellow-300"
                      title="Spend skill point"
                    >
                      +
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <UpcomingQuests />
        <GlassPanel delay={0.3}>
          <p className="text-xs tracking-widest text-cyan-500/70 font-mono mb-3">ACHIEVEMENTS</p>
          <div className="grid grid-cols-2 gap-2">
            {achievements.map((a) => (
              <div
                key={a.id}
                className={`rounded-lg p-3 border text-center ${
                  a.unlocked
                    ? "border-yellow-500/30 bg-yellow-500/5"
                    : "border-slate-800 opacity-50"
                }`}
              >
                <span className="text-2xl">{a.icon}</span>
                <p className="text-xs font-bold mt-1">{a.title}</p>
                <p className="text-[10px] text-slate-600">{a.description}</p>
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
