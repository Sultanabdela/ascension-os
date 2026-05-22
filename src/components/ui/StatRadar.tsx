"use client";

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";
import { STAT_LABELS } from "@/lib/constants/game";
import type { CharacterStats } from "@/lib/types";

export function StatRadar({ stats }: { stats: CharacterStats }) {
  const data = Object.entries(stats).map(([key, value]) => ({
    stat: STAT_LABELS[key as keyof CharacterStats],
    value,
    fullMark: 100,
  }));

  return (
    <ResponsiveContainer width="100%" height={220}>
      <RadarChart data={data}>
        <PolarGrid stroke="rgba(0,240,255,0.15)" />
        <PolarAngleAxis
          dataKey="stat"
          tick={{ fill: "#6b8aab", fontSize: 10 }}
        />
        <Radar
          name="Stats"
          dataKey="value"
          stroke="#00f0ff"
          fill="#00f0ff"
          fillOpacity={0.25}
          strokeWidth={2}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
