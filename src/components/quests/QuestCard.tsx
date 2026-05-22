"use client";

import { motion } from "framer-motion";
import { Check, Flame, Clock } from "lucide-react";
import type { Quest } from "@/lib/types";
import { useGameStore } from "@/lib/store/game-store";
import { cn } from "@/lib/utils/cn";

const difficultyColors = {
  easy: "text-green-400 border-green-500/30",
  normal: "text-blue-400 border-blue-500/30",
  hard: "text-yellow-400 border-yellow-500/30",
  extreme: "text-orange-400 border-orange-500/30",
  boss: "text-red-400 border-red-500/30 bg-red-950/30",
};

const categoryIcons: Record<string, string> = {
  morning: "🌅",
  class: "🏛",
  study: "📚",
  health: "💪",
  boss: "👹",
  penalty: "⚠",
};

interface QuestCardProps {
  quest: Quest;
  index?: number;
}

export function QuestCard({ quest, index = 0 }: QuestCardProps) {
  const completeQuest = useGameStore((s) => s.completeQuest);
  const progress =
    quest.maxProgress > 1
      ? Math.round((quest.progress / quest.maxProgress) * 100)
      : quest.completed
        ? 100
        : 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className={cn(
        "glass rounded-xl p-4 border transition-all",
        quest.completed
          ? "opacity-60 border-green-500/20"
          : quest.difficulty === "boss"
            ? "border-red-500/40 animate-pulse"
            : "border-cyan-500/15 hover:border-cyan-500/30"
      )}
    >
      <div className="flex gap-3">
        <button
          onClick={() => !quest.completed && completeQuest(quest.id)}
          disabled={quest.completed}
          className={cn(
            "shrink-0 w-10 h-10 rounded-lg border flex items-center justify-center transition-all",
            quest.completed
              ? "bg-green-500/20 border-green-500/50 text-green-400"
              : "border-cyan-500/30 hover:bg-cyan-500/20 hover:border-cyan-400"
          )}
        >
          {quest.completed ? <Check size={18} /> : <span className="text-lg">{categoryIcons[quest.category]}</span>}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h3 className={cn("font-semibold text-sm", quest.completed && "line-through text-slate-500")}>
              {quest.title}
            </h3>
            <span
              className={cn(
                "text-[10px] uppercase px-1.5 py-0.5 rounded border font-mono",
                difficultyColors[quest.difficulty]
              )}
            >
              {quest.difficulty}
            </span>
          </div>
          <p className="text-xs text-slate-500 mb-2">{quest.description}</p>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="text-cyan-400 font-mono">+{quest.xpReward} XP</span>
            {quest.scheduledTime && (
              <span className="flex items-center gap-1 text-slate-500">
                <Clock size={12} /> {quest.scheduledTime}
              </span>
            )}
            {quest.streakEligible && (
              <span className="flex items-center gap-1 text-orange-400">
                <Flame size={12} /> streak
              </span>
            )}
          </div>

          {quest.maxProgress > 1 && !quest.completed && (
            <div className="mt-2 h-1 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-cyan-500/70 transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
