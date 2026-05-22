"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Swords,
  Target,
  BookOpen,
  BarChart3,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState, useEffect } from "react";
import { APP_NAME } from "@/lib/constants/game";
import { hasLocalGameData } from "@/lib/storage/local-storage";
import { useGameStore } from "@/lib/store/game-store";
import { cn } from "@/lib/utils/cn";

const nav = [
  { href: "/dashboard", label: "Command", icon: LayoutDashboard },
  { href: "/quests", label: "Quests", icon: Swords },
  { href: "/focus", label: "Focus", icon: Target },
  { href: "/exam", label: "CSCA Ops", icon: BookOpen },
  { href: "/analytics", label: "Intel", icon: BarChart3 },
];

export function Sidebar() {
  const pathname = usePathname();
  const user = useGameStore((s) => s.user);
  const logout = useGameStore((s) => s.logout);
  const [open, setOpen] = useState(false);
  const [hasSave, setHasSave] = useState(false);

  useEffect(() => {
    setHasSave(hasLocalGameData());
  }, []);

  const NavContent = () => (
    <>
      <div className="p-4 border-b border-cyan-500/20">
        <p className="text-[10px] tracking-[0.3em] text-cyan-500/70 font-mono">SYSTEM</p>
        <h1 className="text-lg font-bold neon-text-cyan tracking-tight">{APP_NAME}</h1>
        {user && (
          <p className="text-xs text-slate-500 mt-1 truncate">
            {user.avatar} {user.codename} · {user.rank}
          </p>
        )}
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {nav.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all",
                active
                  ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/30"
                  : "text-slate-400 hover:text-cyan-300 hover:bg-white/5"
              )}
            >
              <Icon size={18} />
              {item.label}
              {active && (
                <motion.div
                  layoutId="nav-indicator"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400"
                />
              )}
            </Link>
          );
        })}
      </nav>
      <div className="p-3 border-t border-cyan-500/20 space-y-2">
        <p className="px-3 text-[10px] text-slate-600 font-mono leading-relaxed">
          💾 Saved on this computer only
          {hasSave ? " · data found" : ""}
        </p>
        <button
          onClick={() => {
            logout();
            window.location.href = "/";
          }}
          className="flex items-center gap-2 w-full px-3 py-2 text-sm text-slate-500 hover:text-red-400 rounded-lg hover:bg-red-500/10 transition-colors"
        >
          <LogOut size={16} />
          Disconnect
        </button>
      </div>
    </>
  );

  return (
    <>
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 glass rounded-lg text-cyan-400"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      <aside className="hidden lg:flex flex-col w-56 shrink-0 glass border-r border-cyan-500/20 min-h-screen">
        <NavContent />
      </aside>

      {open && (
        <motion.aside
          initial={{ x: -280 }}
          animate={{ x: 0 }}
          className="lg:hidden fixed inset-y-0 left-0 z-40 w-64 glass-strong flex flex-col"
        >
          <NavContent />
        </motion.aside>
      )}
      {open && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-black/60"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}
