import { RANK_THRESHOLDS } from "@/lib/constants/game";
import type { Rank } from "@/lib/types";

export function xpForLevel(level: number): number {
  return Math.floor(500 + level * 750 + Math.pow(level, 1.8) * 100);
}

export function totalXpForLevel(level: number): number {
  let total = 0;
  for (let i = 1; i < level; i++) {
    total += xpForLevel(i);
  }
  return total;
}

export function getLevelFromXp(totalXp: number): number {
  let level = 1;
  let accumulated = 0;
  while (true) {
    const needed = xpForLevel(level);
    if (accumulated + needed > totalXp) break;
    accumulated += needed;
    level++;
    if (level > 99) break;
  }
  return level;
}

export function getXpProgress(totalXp: number): {
  level: number;
  current: number;
  required: number;
  percent: number;
} {
  const level = getLevelFromXp(totalXp);
  const levelStart = totalXpForLevel(level);
  const required = xpForLevel(level);
  const current = totalXp - levelStart;
  const percent = Math.min(100, Math.round((current / required) * 100));
  return { level, current, required, percent };
}

export function getRankFromLevel(level: number): Rank {
  let rank: Rank = "E";
  for (const entry of RANK_THRESHOLDS) {
    if (level >= entry.minLevel) rank = entry.rank;
  }
  return rank;
}

export function applyComboBonus(baseXp: number, comboMultiplier: number): number {
  return Math.round(baseXp * comboMultiplier);
}
