"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils/cn";

interface GlassPanelProps {
  children: React.ReactNode;
  className?: string;
  glow?: "cyan" | "magenta" | "purple" | "none";
  hover?: boolean;
  delay?: number;
}

const glowMap = {
  cyan: "hover:shadow-[0_0_30px_rgba(0,240,255,0.15)]",
  magenta: "hover:shadow-[0_0_30px_rgba(255,45,149,0.15)]",
  purple: "hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]",
  none: "",
};

export function GlassPanel({
  children,
  className,
  glow = "cyan",
  hover = true,
  delay = 0,
}: GlassPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className={cn(
        "glass neon-border rounded-xl p-4 md:p-5 relative overflow-hidden",
        hover && "transition-shadow duration-300",
        hover && glowMap[glow],
        className
      )}
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
      {children}
    </motion.div>
  );
}
