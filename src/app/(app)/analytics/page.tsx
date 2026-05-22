"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { useGameStore } from "@/lib/store/game-store";
import { format } from "date-fns";

const heatmapData = [
  { hour: "5am", value: 4 },
  { hour: "6am", value: 8 },
  { hour: "7am", value: 6 },
  { hour: "8am", value: 3 },
  { hour: "2pm", value: 5 },
  { hour: "3pm", value: 7 },
  { hour: "8pm", value: 6 },
  { hour: "9pm", value: 4 },
];

export default function AnalyticsPage() {
  const xpHistory = useGameStore((s) => s.xpHistory).slice(0, 12);
  const user = useGameStore((s) => s.user);
  const achievements = useGameStore((s) => s.achievements);
  const unlocked = achievements.filter((a) => a.unlocked).length;

  const xpByDay = xpHistory.reduce<Record<string, number>>((acc, e) => {
    const day = format(new Date(e.timestamp), "MMM d");
    acc[day] = (acc[day] ?? 0) + (e.amount > 0 ? e.amount : 0);
    return acc;
  }, {});

  const chartData = Object.entries(xpByDay).map(([day, xp]) => ({ day, xp }));
  if (chartData.length === 0) {
    chartData.push(
      { day: "Mon", xp: 0 },
      { day: "Tue", xp: 0 },
      { day: "Wed", xp: 0 }
    );
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <header>
        <p className="text-[10px] tracking-[0.4em] text-cyan-500/60 font-mono">INTEL DIVISION</p>
        <h1 className="text-2xl font-bold text-white">Analytics</h1>
      </header>

      <div className="grid sm:grid-cols-3 gap-4">
        <GlassPanel className="text-center">
          <p className="text-3xl font-bold text-cyan-400">{user?.xp.toLocaleString() ?? 0}</p>
          <p className="text-xs text-slate-500 mt-1">Total XP</p>
        </GlassPanel>
        <GlassPanel className="text-center">
          <p className="text-3xl font-bold text-purple-400">{user?.studyHoursTotal.toFixed(1) ?? 0}</p>
          <p className="text-xs text-slate-500 mt-1">Study Hours</p>
        </GlassPanel>
        <GlassPanel className="text-center">
          <p className="text-3xl font-bold text-yellow-400">
            {unlocked}/{achievements.length}
          </p>
          <p className="text-xs text-slate-500 mt-1">Achievements</p>
        </GlassPanel>
      </div>

      <GlassPanel>
        <p className="text-xs tracking-widest text-cyan-500/70 font-mono mb-3">XP HISTORY</p>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={chartData}>
            <XAxis dataKey="day" tick={{ fill: "#6b8aab", fontSize: 10 }} />
            <YAxis tick={{ fill: "#6b8aab", fontSize: 10 }} />
            <Tooltip
              contentStyle={{
                background: "#0a0f1c",
                border: "1px solid rgba(0,240,255,0.3)",
                borderRadius: 8,
              }}
            />
            <Bar dataKey="xp" radius={[4, 4, 0, 0]}>
              {chartData.map((_, i) => (
                <Cell key={i} fill={i % 2 === 0 ? "#00f0ff" : "#a855f7"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </GlassPanel>

      <GlassPanel>
        <p className="text-xs tracking-widest text-cyan-500/70 font-mono mb-3">
          STUDY ACTIVITY HEATMAP
        </p>
        <div className="flex flex-wrap gap-2">
          {heatmapData.map((h) => (
            <div key={h.hour} className="text-center">
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center text-xs font-mono text-white"
                style={{
                  background: `rgba(0, 240, 255, ${h.value / 10})`,
                  border: "1px solid rgba(0,240,255,0.2)",
                }}
              >
                {h.value}h
              </div>
              <p className="text-[10px] text-slate-600 mt-1">{h.hour}</p>
            </div>
          ))}
        </div>
      </GlassPanel>

      <GlassPanel>
        <p className="text-xs tracking-widest text-cyan-500/70 font-mono mb-3">RECENT XP EVENTS</p>
        {xpHistory.length === 0 ? (
          <p className="text-sm text-slate-500">Complete quests to populate intel.</p>
        ) : (
          <ul className="space-y-2 max-h-64 overflow-y-auto">
            {xpHistory.map((e) => (
              <li
                key={e.id}
                className="flex justify-between text-sm py-2 border-b border-slate-800/50"
              >
                <span className="text-slate-400 truncate flex-1 mr-2">{e.reason}</span>
                <span
                  className={
                    e.type === "gain" ? "text-cyan-400 font-mono" : "text-red-400 font-mono"
                  }
                >
                  {e.amount > 0 ? "+" : ""}
                  {e.amount}
                </span>
              </li>
            ))}
          </ul>
        )}
      </GlassPanel>
    </div>
  );
}
