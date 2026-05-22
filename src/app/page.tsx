"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Zap,
  Swords,
  Target,
  BookOpen,
  Shield,
  ChevronRight,
} from "lucide-react";
import { APP_NAME, APP_TAGLINE } from "@/lib/constants/game";
import { NeonButton } from "@/components/ui/NeonButton";

const features = [
  { icon: Swords, title: "Daily Quests", desc: "Morning rituals, class blocks, study missions" },
  { icon: Zap, title: "XP & Ranks", desc: "E to Monarch progression with combo multipliers" },
  { icon: Target, title: "Focus Mode", desc: "Pomodoro & 1h40 deep work with UI lock" },
  { icon: BookOpen, title: "CSCA Ops", desc: "Exam countdown, topic mastery, Sunday boss fights" },
  { icon: Shield, title: "Penalty System", desc: "Accountability for oversleep & distractions" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-950/20 via-transparent to-cyan-950/10 pointer-events-none" />

      <nav className="relative z-10 flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
        <div>
          <p className="text-[10px] tracking-[0.4em] text-cyan-500/60 font-mono">SYSTEM v1.0</p>
          <h1 className="text-xl font-bold neon-text-cyan">{APP_NAME}</h1>
        </div>
        <div className="flex gap-3">
          <NeonButton href="/login" variant="ghost">
            Login
          </NeonButton>
          <NeonButton href="/register">Awaken</NeonButton>
        </div>
      </nav>

      <section className="relative z-10 max-w-6xl mx-auto px-6 pt-16 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs tracking-[0.5em] text-magenta-400 font-mono mb-4">
            ◆ PLAYER AWAKENING PROTOCOL ◆
          </p>
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black leading-tight mb-4">
            <span className="text-white">Level Up</span>
            <br />
            <span className="neon-text-cyan">Your Real Life</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-lg mb-8">{APP_TAGLINE}</p>
          <p className="text-sm text-slate-500 max-w-2xl mx-auto mb-10">
            Transform CSCA exam preparation into an elite RPG. Complete daily quests,
            earn XP, climb ranks from E to Monarch, and dominate the June 27 boss fight.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <NeonButton href="/register" className="text-base px-8 py-3">
              Begin Ascension <ChevronRight size={18} />
            </NeonButton>
            <NeonButton href="/login" variant="secondary">
              Enter Command Center
            </NeonButton>
          </div>
        </motion.div>

        <motion.div
          className="mt-20 glass rounded-2xl p-6 max-w-3xl mx-auto neon-border"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="grid grid-cols-3 gap-4 text-center font-mono text-sm">
            <div>
              <p className="text-3xl font-bold neon-text-cyan">7</p>
              <p className="text-slate-500 text-xs mt-1">Core Stats</p>
            </div>
            <div>
              <p className="text-3xl font-bold neon-text-magenta">27</p>
              <p className="text-slate-500 text-xs mt-1">Daily Quests</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-purple-400">S</p>
              <p className="text-slate-500 text-xs mt-1">Max Rank</p>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-24">
        <h3 className="text-center text-xs tracking-[0.4em] text-cyan-500/60 font-mono mb-8">
          SYSTEM MODULES
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              className="glass rounded-xl p-5 hover:border-cyan-500/40 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <f.icon className="text-cyan-400 mb-3" size={24} />
              <h4 className="font-bold text-white mb-1">{f.title}</h4>
              <p className="text-sm text-slate-500">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="relative z-10 border-t border-cyan-500/10 py-6 text-center text-xs text-slate-600 font-mono">
        <p>ASCENSION OS · CSCA 2026 · Built for hunters who refuse to stay E-Rank</p>
        <Link href="/login" className="text-cyan-600/60 hover:text-cyan-400 mt-2 inline-block">
          Already awakened? Login →
        </Link>
      </footer>
    </div>
  );
}
