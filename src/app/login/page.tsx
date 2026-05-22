"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { APP_NAME } from "@/lib/constants/game";
import { useGameStore } from "@/lib/store/game-store";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { NeonButton } from "@/components/ui/NeonButton";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [codename, setCodename] = useState("");
  const login = useGameStore((s) => s.login);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email || "hunter@system.local", codename);
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 cyber-bg">
      <motion.div
        className="w-full max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="text-center mb-8">
          <p className="text-[10px] tracking-[0.4em] text-cyan-500/60 font-mono">SYSTEM ACCESS</p>
          <h1 className="text-2xl font-bold neon-text-cyan">{APP_NAME}</h1>
        </div>

        <GlassPanel glow="cyan">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs text-slate-500 font-mono uppercase tracking-wider">
                Email / ID
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full mt-1 px-4 py-2.5 rounded-lg bg-slate-900/50 border border-cyan-500/20 text-white focus:border-cyan-500/50 focus:outline-none transition-colors"
                placeholder="hunter@academy.local"
              />
            </div>
            <div>
              <label className="text-xs text-slate-500 font-mono uppercase tracking-wider">
                Codename
              </label>
              <input
                type="text"
                value={codename}
                onChange={(e) => setCodename(e.target.value)}
                className="w-full mt-1 px-4 py-2.5 rounded-lg bg-slate-900/50 border border-cyan-500/20 text-white focus:border-cyan-500/50 focus:outline-none"
                placeholder="Shadow Hunter"
              />
            </div>
            <NeonButton type="submit" className="w-full justify-center">
              Connect to System
            </NeonButton>
          </form>
          <p className="text-center text-[10px] text-slate-600 mt-3 font-mono">
            Progress saves on this computer only (browser storage).
          </p>
          <p className="text-center text-xs text-slate-500 mt-4">
            New hunter?{" "}
            <Link href="/register" className="text-cyan-400 hover:underline">
              Register awakening
            </Link>
          </p>
        </GlassPanel>
        <Link
          href="/"
          className="block text-center text-xs text-slate-600 hover:text-cyan-500 mt-6 font-mono"
        >
          ← Return to surface
        </Link>
      </motion.div>
    </div>
  );
}
