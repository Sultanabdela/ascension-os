"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";

interface NeonButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "danger" | "ghost";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}

const variants = {
  primary:
    "bg-gradient-to-r from-cyan-600/80 to-purple-600/80 border-cyan-400/50 text-white hover:shadow-[0_0_25px_rgba(0,240,255,0.4)]",
  secondary:
    "bg-transparent border-magenta-500/50 text-magenta-300 hover:shadow-[0_0_20px_rgba(255,45,149,0.3)]",
  danger:
    "bg-red-950/50 border-red-500/50 text-red-300",
  ghost:
    "bg-transparent border-slate-600/50 text-slate-300 hover:border-cyan-500/50",
};

export function NeonButton({
  children,
  href,
  onClick,
  variant = "primary",
  className,
  type = "button",
  disabled,
}: NeonButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border font-semibold text-sm tracking-wider uppercase transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none",
    variants[variant],
    className
  );

  if (href) {
    return (
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Link href={href} className={classes}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
    >
      {children}
    </motion.button>
  );
}
