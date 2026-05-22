"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils/cn";

interface XPBarProps {
  current: number;
  required: number;
  percent: number;
  level: number;
  className?: string;
  showLabel?: boolean;
}

export function XPBar({
  current,
  required,
  percent,
  level,
  className,
  showLabel = true,
}: XPBarProps) {
  return (
    <div className={cn("w-full", className)}>
      {showLabel && (
        <div className="flex justify-between text-xs mb-1.5 font-mono">
          <span className="text-cyan-400">LV.{level}</span>
          <span className="text-slate-400">
            {current.toLocaleString()} / {required.toLocaleString()} XP
          </span>
        </div>
      )}
      <div className="h-2.5 bg-slate-900/80 rounded-full overflow-hidden border border-cyan-500/20">
        <motion.div
          className="h-full rounded-full xp-glow bg-gradient-to-r from-cyan-600 via-cyan-400 to-purple-500"
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
