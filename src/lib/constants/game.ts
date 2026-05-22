import type { Rank, StatKey } from "@/lib/types";

export const APP_NAME = "ASCENSION OS";
export const APP_TAGLINE = "Real Life. Real Power. Level Up.";

export const CSCA_EXAM_DATE = new Date("2026-06-27T09:00:00");

export const STAT_LABELS: Record<StatKey, string> = {
  knowledge: "Knowledge",
  discipline: "Discipline",
  focus: "Focus",
  endurance: "Endurance",
  intelligence: "Intelligence",
  consistency: "Consistency",
  strength: "Strength",
};

export const RANK_THRESHOLDS: { rank: Rank; minLevel: number }[] = [
  { rank: "E", minLevel: 1 },
  { rank: "D", minLevel: 5 },
  { rank: "C", minLevel: 10 },
  { rank: "B", minLevel: 20 },
  { rank: "A", minLevel: 35 },
  { rank: "S", minLevel: 50 },
  { rank: "MONARCH", minLevel: 75 },
];

export const TITLES_BY_RANK: Record<Rank, string[]> = {
  E: ["Awakened", "Rookie Hunter", "System Candidate"],
  D: ["Rising Shadow", "Disciplined Cadet", "Night Walker"],
  C: ["Elite Trainee", "Gate Breaker", "Focus Blade"],
  B: ["Shadow Soldier", "Academy Ace", "Deep Work Master"],
  A: ["S-Rank Candidate", "Exam Slayer", "Monarch's Heir"],
  S: ["National Level", "CSCA Conqueror", "Absolute Hunter"],
  MONARCH: ["Shadow Monarch", "Ascended One", "System Overlord"],
};

export const DIFFICULTY_XP: Record<string, number> = {
  easy: 50,
  normal: 100,
  hard: 200,
  extreme: 350,
  boss: 800,
};

export const PENALTY_XP = {
  oversleep: -75,
  skipStudy: -150,
  socialMedia: -50,
  missedQuest: -30,
};

export const COMBO_MULTIPLIERS = [1, 1.1, 1.25, 1.5, 2];

export const MOTIVATIONAL_MESSAGES = [
  "The System has detected increased focus potential. Proceed.",
  "Your stats are rising. The gate to the next rank is opening.",
  "Discipline is your weapon. Wield it without hesitation.",
  "Every completed quest rewrites your fate.",
  "CSCA victory is not luck — it is accumulated XP.",
  "Shadows grow where consistency lives.",
  "Today's grind is tomorrow's S-Rank clearance.",
  "Boss fight approaching. Prepare your mind.",
];

export const CLASS_SCHEDULE = {
  mondayWednesday: [
    { start: "10:40", end: "13:05", label: "Morning Block" },
    { start: "14:50", end: "16:25", label: "Afternoon Block" },
  ],
  tuesdayThursdayFriday: [
    { start: "08:00", end: "10:30", label: "Morning Block" },
    { start: "14:50", end: "17:25", label: "Afternoon Block" },
  ],
};
