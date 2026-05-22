"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, RotateCcw, Shield } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { NeonButton } from "@/components/ui/NeonButton";
import { useGameStore } from "@/lib/store/game-store";

type Mode = "pomodoro" | "deep_work";

const PRESETS: Record<Mode, number> = {
  pomodoro: 25,
  deep_work: 100,
};

export function FocusTimer() {
  const [mode, setMode] = useState<Mode>("deep_work");
  const [minutes, setMinutes] = useState(PRESETS.deep_work);
  const [secondsLeft, setSecondsLeft] = useState(PRESETS.deep_work * 60);
  const [running, setRunning] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [locked, setLocked] = useState(false);

  const startSession = useGameStore((s) => s.startFocusSession);
  const endSession = useGameStore((s) => s.endFocusSession);
  const focusSessions = useGameStore((s) => s.focusSessions);

  const reset = useCallback(() => {
    setRunning(false);
    setLocked(false);
    setSecondsLeft(minutes * 60);
    setSessionId(null);
  }, [minutes]);

  useEffect(() => {
    setSecondsLeft(minutes * 60);
  }, [minutes, mode]);

  useEffect(() => {
    if (!running || secondsLeft <= 0) return;
    const t = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [running, secondsLeft]);

  useEffect(() => {
    if (secondsLeft === 0 && running && sessionId) {
      setRunning(false);
      endSession(sessionId, true);
      setLocked(false);
    }
  }, [secondsLeft, running, sessionId, endSession]);

  const start = () => {
    const id = crypto.randomUUID();
    setSessionId(id);
    startSession(mode, minutes);
    setRunning(true);
    setLocked(true);
  };

  const pause = () => setRunning(false);
  const resume = () => setRunning(true);

  const stop = () => {
    if (sessionId) endSession(sessionId, false);
    reset();
  };

  const switchMode = (m: Mode) => {
    if (running) return;
    setMode(m);
    setMinutes(PRESETS[m]);
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const progress = 1 - secondsLeft / (minutes * 60);
  const completedCount = focusSessions.filter((s) => s.completed).length;

  return (
    <div className="max-w-lg mx-auto">
      <GlassPanel glow="purple" className="text-center relative">
        {locked && (
          <motion.div
            className="absolute inset-0 z-10 flex items-center justify-center bg-black/40 rounded-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="flex items-center gap-2 text-cyan-400 text-sm font-mono">
              <Shield size={16} className="animate-pulse" />
              DEEP WORK MODE — UI LOCKED
            </div>
          </motion.div>
        )}

        <div className="flex gap-2 justify-center mb-6">
          {(["pomodoro", "deep_work"] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => switchMode(m)}
              disabled={running}
              className={`px-4 py-1.5 rounded-lg text-xs uppercase tracking-wider border transition-all ${
                mode === m
                  ? "border-cyan-500/50 bg-cyan-500/15 text-cyan-300"
                  : "border-slate-700 text-slate-500"
              }`}
            >
              {m === "pomodoro" ? "Pomodoro 25m" : "Deep Work 1h40"}
            </button>
          ))}
        </div>

        <div className="relative w-48 h-48 mx-auto mb-6">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="#1e293b" strokeWidth="4" />
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="url(#timerGrad)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={`${progress * 283} 283`}
              className="transition-all duration-1000"
            />
            <defs>
              <linearGradient id="timerGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00f0ff" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.span
                key={`${mins}-${secs}`}
                className="text-4xl font-mono font-bold text-white"
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
              >
                {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
              </motion.span>
            </AnimatePresence>
            <span className="text-[10px] text-slate-500 mt-1 tracking-widest">
              {running ? "IN PROGRESS" : "READY"}
            </span>
          </div>
        </div>

        <div className="flex justify-center gap-3">
          {!running && secondsLeft === minutes * 60 && (
            <NeonButton onClick={start}>
              <Play size={16} /> Initiate
            </NeonButton>
          )}
          {running && (
            <NeonButton variant="secondary" onClick={pause}>
              <Pause size={16} /> Pause
            </NeonButton>
          )}
          {!running && secondsLeft < minutes * 60 && secondsLeft > 0 && (
            <NeonButton onClick={resume}>
              <Play size={16} /> Resume
            </NeonButton>
          )}
          <NeonButton variant="ghost" onClick={stop}>
            <RotateCcw size={16} /> Abort
          </NeonButton>
        </div>

        <p className="text-xs text-slate-500 mt-4 font-mono">
          Sessions completed: {completedCount} · Focus streak active
        </p>
      </GlassPanel>
    </div>
  );
}
