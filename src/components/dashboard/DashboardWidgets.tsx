"use client";

import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Flame, Clock, Target, BookOpen, Zap } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { XPBar } from "@/components/ui/XPBar";
import { useGameStore, useXpProgress } from "@/lib/store/game-store";
import { getExamCountdown } from "@/lib/game/exam";
import { QuestCard } from "@/components/quests/QuestCard";

const weeklyData = [
  { day: "Mon", xp: 420, study: 3.2 },
  { day: "Tue", xp: 680, study: 4.5 },
  { day: "Wed", xp: 350, study: 2.8 },
  { day: "Thu", xp: 720, study: 5.1 },
  { day: "Fri", xp: 590, study: 4.0 },
  { day: "Sat", xp: 810, study: 5.8 },
  { day: "Sun", xp: 950, study: 6.2 },
];

export function HeroStats() {
  const user = useGameStore((s) => s.user);
  const xp = useXpProgress();
  const message = useGameStore((s) => s.getMotivationalMessage)();
  const { days, hours } = getExamCountdown();

  if (!user) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <GlassPanel className="lg:col-span-2" glow="cyan" delay={0}>
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <div className="text-5xl">{user.avatar}</div>
          <div className="flex-1 w-full">
            <p className="text-[10px] tracking-widest text-cyan-500/70 font-mono">HUNTER PROFILE</p>
            <h2 className="text-2xl font-bold text-white">{user.codename}</h2>
            <p className="text-sm text-slate-400">{user.title}</p>
            <div className="flex flex-wrap gap-3 mt-2 text-sm">
              <span className={`rank-${user.rank} font-bold text-lg`}>Rank {user.rank}</span>
              <span className="text-slate-500">·</span>
              <span className="flex items-center gap-1 text-orange-400">
                <Flame size={14} /> {user.streak} day streak
              </span>
              <span className="text-purple-400">×{user.comboMultiplier.toFixed(1)} combo</span>
            </div>
            <div className="mt-4">
              <XPBar
                current={xp.current}
                required={xp.required}
                percent={xp.percent}
                level={xp.level}
              />
            </div>
          </div>
        </div>
        <motion.p
          className="mt-4 text-xs text-cyan-400/80 font-mono border-l-2 border-cyan-500/50 pl-3"
          key={message}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          [SYSTEM] {message}
        </motion.p>
      </GlassPanel>

      <GlassPanel glow="magenta" delay={0.1}>
        <p className="text-[10px] tracking-widest text-magenta-400/70 font-mono mb-2">CSCA COUNTDOWN</p>
        <div className="text-center py-2">
          <div className="text-4xl font-black neon-text-magenta">{days}</div>
          <p className="text-xs text-slate-500">DAYS REMAINING</p>
          <p className="text-lg text-slate-400 mt-1 font-mono">{hours}h</p>
          <p className="text-[10px] text-slate-600 mt-2">June 27, 2026 · Boss Zone</p>
        </div>
      </GlassPanel>
    </div>
  );
}

export function QuickStats() {
  const user = useGameStore((s) => s.user);
  const quests = useGameStore((s) => s.quests);
  const completed = quests.filter((q) => q.completed).length;

  if (!user) return null;

  const stats = [
    { icon: Zap, label: "Skill Pts", value: user.skillPoints, color: "text-yellow-400" },
    { icon: BookOpen, label: "Study Hrs", value: user.studyHoursTotal.toFixed(1), color: "text-cyan-400" },
    { icon: Target, label: "Focus Min", value: user.focusMinutesTotal, color: "text-purple-400" },
    { icon: Clock, label: "Quests", value: `${completed}/${quests.length}`, color: "text-green-400" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {stats.map((s, i) => (
        <GlassPanel key={s.label} delay={0.05 * i} className="text-center py-3">
          <s.icon className={`mx-auto mb-1 ${s.color}`} size={20} />
          <p className="text-xl font-bold text-white">{s.value}</p>
          <p className="text-[10px] text-slate-500 uppercase tracking-wider">{s.label}</p>
        </GlassPanel>
      ))}
    </div>
  );
}

export function WeeklyChart() {
  return (
    <GlassPanel delay={0.2}>
      <p className="text-xs tracking-widest text-cyan-500/70 font-mono mb-3">WEEKLY PERFORMANCE</p>
      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={weeklyData}>
          <defs>
            <linearGradient id="xpGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00f0ff" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#00f0ff" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="day" tick={{ fill: "#6b8aab", fontSize: 10 }} axisLine={false} />
          <YAxis hide />
          <Tooltip
            contentStyle={{
              background: "#0a0f1c",
              border: "1px solid rgba(0,240,255,0.3)",
              borderRadius: 8,
              fontSize: 12,
            }}
          />
          <Area
            type="monotone"
            dataKey="xp"
            stroke="#00f0ff"
            fill="url(#xpGrad)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </GlassPanel>
  );
}

export function UpcomingQuests() {
  const quests = useGameStore((s) => s.quests);
  const pending = quests.filter((q) => !q.completed).slice(0, 4);

  return (
    <GlassPanel delay={0.25}>
      <p className="text-xs tracking-widest text-cyan-500/70 font-mono mb-3">ACTIVE QUESTS</p>
      <div className="space-y-2">
        {pending.length === 0 ? (
          <p className="text-sm text-green-400 text-center py-4">All quests cleared. Legendary.</p>
        ) : (
          pending.map((q, i) => <QuestCard key={q.id} quest={q} index={i} />)
        )}
      </div>
    </GlassPanel>
  );
}
