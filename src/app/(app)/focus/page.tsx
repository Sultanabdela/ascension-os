"use client";

import { FocusTimer } from "@/components/focus/FocusTimer";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { useGameStore } from "@/lib/store/game-store";
import { format } from "date-fns";

export default function FocusPage() {
  const sessions = useGameStore((s) => s.focusSessions).slice(0, 8);
  const user = useGameStore((s) => s.user);

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      <header className="text-center">
        <p className="text-[10px] tracking-[0.4em] text-purple-400/70 font-mono">DEEP WORK MODULE</p>
        <h1 className="text-2xl font-bold text-white">Focus Mode</h1>
        <p className="text-sm text-slate-500 mt-1">
          Total focus: {user?.focusMinutesTotal ?? 0} minutes
        </p>
      </header>

      <FocusTimer />

      <GlassPanel>
        <p className="text-xs tracking-widest text-cyan-500/70 font-mono mb-3">SESSION LOG</p>
        {sessions.length === 0 ? (
          <p className="text-sm text-slate-500 text-center py-4">No sessions yet. Initiate focus.</p>
        ) : (
          <ul className="space-y-2">
            {sessions.map((s) => (
              <li
                key={s.id}
                className="flex justify-between text-sm py-2 border-b border-slate-800/50 last:border-0"
              >
                <span className="text-slate-400 font-mono text-xs">
                  {format(new Date(s.startedAt), "MMM d HH:mm")}
                </span>
                <span className="text-slate-300">{s.type.replace("_", " ")} · {s.durationMinutes}m</span>
                <span className={s.completed ? "text-cyan-400" : "text-red-400/60"}>
                  {s.completed ? `+${s.xpEarned} XP` : "aborted"}
                </span>
              </li>
            ))}
          </ul>
        )}
      </GlassPanel>
    </div>
  );
}
