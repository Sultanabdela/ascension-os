"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useGameStore } from "@/lib/store/game-store";

export function SystemAlertStack() {
  const notifications = useGameStore((s) => s.notifications);
  const markRead = useGameStore((s) => s.markNotificationRead);
  const unread = notifications.filter((n) => !n.read).slice(0, 3);

  return (
    <div className="fixed top-20 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {unread.map((n) => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 80 }}
            className="glass-strong rounded-lg p-3 pointer-events-auto border-l-4 border-cyan-500"
          >
            <div className="flex justify-between items-start gap-2">
              <div>
                <p className="text-[10px] tracking-widest text-cyan-400 font-mono">
                  {n.type === "level_up" ? "◆ LEVEL UP" : "◆ SYSTEM"}
                </p>
                <p className="font-bold text-sm text-white">{n.title}</p>
                <p className="text-xs text-slate-400 mt-0.5">{n.message}</p>
              </div>
              <button
                onClick={() => markRead(n.id)}
                className="text-slate-500 hover:text-white shrink-0"
              >
                <X size={14} />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
