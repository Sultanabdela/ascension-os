"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useGameStore } from "@/lib/store/game-store";
import { NeonButton } from "@/components/ui/NeonButton";

export function LevelUpModal() {
  const levelUpPending = useGameStore((s) => s.levelUpPending);
  const user = useGameStore((s) => s.user);
  const dismiss = useGameStore((s) => s.dismissLevelUp);

  if (!user) return null;

  return (
    <AnimatePresence>
      {levelUpPending && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="glass-strong rounded-2xl p-8 max-w-md w-full text-center relative overflow-hidden"
            initial={{ scale: 0.5, rotateX: 20 }}
            animate={{ scale: 1, rotateX: 0 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", damping: 15 }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/10 via-transparent to-purple-500/10" />
            <motion.p
              className="text-xs tracking-[0.4em] text-cyan-400 mb-2 font-mono"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              SYSTEM NOTIFICATION
            </motion.p>
            <h2 className="text-4xl font-bold neon-text-cyan mb-2">LEVEL UP</h2>
            <motion.div
              className={`text-6xl font-black rank-${user.rank} mb-4`}
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: 3, duration: 0.5 }}
            >
              {user.level}
            </motion.div>
            <p className="text-slate-300 mb-1">
              Rank: <span className={`rank-${user.rank} font-bold`}>{user.rank}</span>
            </p>
            <p className="text-sm text-slate-500 mb-6">{user.title}</p>
            <NeonButton onClick={dismiss}>Continue Ascension</NeonButton>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
