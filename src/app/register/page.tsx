"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { APP_NAME } from "@/lib/constants/game";
import { useGameStore } from "@/lib/store/game-store";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { NeonButton } from "@/components/ui/NeonButton";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [codename, setCodename] = useState("");
  const [password, setPassword] = useState("");
  const register = useGameStore((s) => s.register);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    register(email || "hunter@system.local", codename || "Hunter", password);
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 cyber-bg">
      <motion.div
        className="w-full max-w-md"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="text-center mb-8">
          <motion.p
            className="text-[10px] tracking-[0.4em] text-magenta-400 font-mono"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            ◆ AWAKENING PROTOCOL ◆
          </motion.p>
          <h1 className="text-2xl font-bold text-white mt-2">Join {APP_NAME}</h1>
        </div>

        <GlassPanel glow="magenta">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs text-slate-500 font-mono uppercase">Codename *</label>
              <input
                required
                value={codename}
                onChange={(e) => setCodename(e.target.value)}
                className="w-full mt-1 px-4 py-2.5 rounded-lg bg-slate-900/50 border border-magenta-500/20 text-white focus:border-magenta-500/50 focus:outline-none"
                placeholder="Your hunter name"
              />
            </div>
            <div>
              <label className="text-xs text-slate-500 font-mono uppercase">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full mt-1 px-4 py-2.5 rounded-lg bg-slate-900/50 border border-magenta-500/20 text-white focus:outline-none focus:border-magenta-500/50"
              />
            </div>
            <div>
              <label className="text-xs text-slate-500 font-mono uppercase">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full mt-1 px-4 py-2.5 rounded-lg bg-slate-900/50 border border-magenta-500/20 text-white focus:outline-none focus:border-magenta-500/50"
              />
            </div>
            <NeonButton type="submit" className="w-full justify-center">
              Initiate Awakening
            </NeonButton>
          </form>
          <p className="text-center text-xs text-slate-500 mt-4">
            <Link href="/login" className="text-cyan-400 hover:underline">
              Already registered?
            </Link>
          </p>
        </GlassPanel>
      </motion.div>
    </div>
  );
}
