"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Skull, Target } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { NeonButton } from "@/components/ui/NeonButton";
import { useGameStore } from "@/lib/store/game-store";
import { getExamCountdown } from "@/lib/game/exam";
import { cn } from "@/lib/utils/cn";
import type { TopicStatus } from "@/lib/types";

const statusColors: Record<TopicStatus, string> = {
  weak: "bg-red-500",
  moderate: "bg-yellow-500",
  strong: "bg-green-500",
};

const statusLabels: Record<TopicStatus, string> = {
  weak: "WEAK",
  moderate: "MODERATE",
  strong: "STRONG",
};

export default function ExamPage() {
  const subjects = useGameStore((s) => s.examSubjects);
  const showBoss = useGameStore((s) => s.showBossFight);
  const dismissBoss = useGameStore((s) => s.dismissBossFight);
  const { days, hours } = getExamCountdown();
  const isSunday = new Date().getDay() === 0;

  const overallMastery = Math.round(
    subjects.reduce((s, sub) => s + sub.mastery, 0) / subjects.length
  );

  return (
    <div className="space-y-6 max-w-4xl">
      <AnimatePresence>
        {showBoss && isSunday && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="text-center max-w-md"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <Skull className="mx-auto text-red-500 mb-4" size={64} />
              <p className="text-xs tracking-[0.5em] text-red-400 font-mono">BOSS ENCOUNTER</p>
              <h2 className="text-4xl font-black text-red-500 mt-2">MOCK EXAM</h2>
              <p className="text-slate-400 mt-2">Sunday CSCA simulation — complete for +800 XP</p>
              <NeonButton className="mt-6" onClick={dismissBoss}>
                Enter Battle
              </NeonButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <header>
        <p className="text-[10px] tracking-[0.4em] text-magenta-400/70 font-mono">CSCA OPERATIONS</p>
        <h1 className="text-2xl font-bold text-white">Exam Preparation</h1>
      </header>

      <div className="grid md:grid-cols-3 gap-4">
        <GlassPanel glow="magenta" className="md:col-span-1 text-center">
          <Target className="mx-auto text-magenta-400 mb-2" size={28} />
          <p className="text-5xl font-black neon-text-magenta">{days}</p>
          <p className="text-xs text-slate-500">days to exam</p>
          <p className="text-sm text-slate-400 font-mono mt-1">{hours}h remaining</p>
        </GlassPanel>
        <GlassPanel className="md:col-span-2">
          <p className="text-xs text-slate-500 font-mono mb-2">OVERALL MASTERY</p>
          <div className="flex items-end gap-4">
            <span className="text-5xl font-bold text-cyan-400">{overallMastery}%</span>
            <div className="flex-1 h-4 bg-slate-900 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-600 to-purple-500"
                initial={{ width: 0 }}
                animate={{ width: `${overallMastery}%` }}
                transition={{ duration: 1 }}
              />
            </div>
          </div>
          {isSunday && (
            <p className="text-xs text-red-400 mt-3 font-mono animate-pulse">
              ⚔ BOSS FIGHT AVAILABLE — Complete Sunday mock exam quest
            </p>
          )}
        </GlassPanel>
      </div>

      <div className="space-y-4">
        {subjects.map((subject, si) => (
          <GlassPanel key={subject.id} delay={si * 0.05}>
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold text-white">{subject.name}</h3>
              <span className="text-cyan-400 font-mono text-sm">{subject.mastery}%</span>
            </div>
            <div className="h-1.5 bg-slate-900 rounded-full mb-4 overflow-hidden">
              <div
                className="h-full bg-cyan-500/60"
                style={{ width: `${subject.mastery}%` }}
              />
            </div>
            <div className="space-y-2">
              {subject.topics.map((topic) => (
                <div
                  key={topic.id}
                  className={cn(
                    "flex items-center gap-3 p-2 rounded-lg border topic-" + topic.status,
                    "border-slate-800/80"
                  )}
                >
                  <div className={cn("w-2 h-8 rounded-full", statusColors[topic.status])} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white">{topic.name}</p>
                    <p className="text-[10px] font-mono text-slate-500">
                      {statusLabels[topic.status]} · {topic.mastery}%
                    </p>
                  </div>
                  <div className="w-20 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={cn("h-full", statusColors[topic.status])}
                      style={{ width: `${topic.mastery}%`, opacity: 0.8 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </GlassPanel>
        ))}
      </div>

      <GlassPanel>
        <p className="text-xs font-mono text-slate-500 mb-2">CLASS SCHEDULE INTEL</p>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-cyan-400 font-mono text-xs mb-1">MON & WED</p>
            <p className="text-slate-400">10:40 – 13:05</p>
            <p className="text-slate-400">14:50 – 16:25</p>
          </div>
          <div>
            <p className="text-purple-400 font-mono text-xs mb-1">TUE, THU, FRI</p>
            <p className="text-slate-400">08:00 – 10:30</p>
            <p className="text-slate-400">14:50 – 17:25</p>
          </div>
        </div>
      </GlassPanel>
    </div>
  );
}
