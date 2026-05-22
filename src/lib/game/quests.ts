import { DIFFICULTY_XP } from "@/lib/constants/game";
import type { Quest, QuestCategory, QuestDifficulty } from "@/lib/types";

function q(
  id: string,
  title: string,
  description: string,
  category: QuestCategory,
  difficulty: QuestDifficulty,
  opts: Partial<Quest> = {}
): Quest {
  return {
    id,
    title,
    description,
    category,
    difficulty,
    xpReward: DIFFICULTY_XP[difficulty] ?? 100,
    completed: false,
    progress: 0,
    maxProgress: 1,
    streakEligible: true,
    ...opts,
  };
}

export function generateDailyQuests(day: number): Quest[] {
  const isMonWed = day === 1 || day === 3;
  const isSun = day === 0;
  const isTueThuFri = day === 2 || day === 4 || day === 5;

  const morning: Quest[] = [
    q("wake-5am", "Wake Up Protocol", "Rise at 05:00 — System activation", "morning", "hard", {
      scheduledTime: "05:00",
      statBoost: { discipline: 2, consistency: 1 },
    }),
    q("shower-exercise", "Morning Recon", "Shower + light exercise (15 min)", "morning", "normal", {
      scheduledTime: "05:15",
      durationMinutes: 15,
      statBoost: { strength: 2, endurance: 1 },
    }),
    q("deep-study-am", "Deep Study — Phase I", "1h40m uninterrupted study block", "study", "extreme", {
      scheduledTime: "05:30",
      durationMinutes: 100,
      maxProgress: 100,
      statBoost: { knowledge: 3, focus: 2, intelligence: 1 },
    }),
    q("read-ready", "Intel Briefing", "Read + prepare for class", "morning", "easy", {
      scheduledTime: "07:30",
      statBoost: { knowledge: 1 },
    }),
  ];

  const classQuests: Quest[] = [];
  if (isMonWed) {
    classQuests.push(
      q("class-mw-1", "Academy Block I", "10:40 – 13:05 class attendance", "class", "normal", {
        scheduledTime: "10:40",
        dayOfWeek: [1, 3],
      }),
      q("class-mw-2", "Academy Block II", "14:50 – 16:25 class attendance", "class", "normal", {
        scheduledTime: "14:50",
        dayOfWeek: [1, 3],
      })
    );
  }
  if (isTueThuFri) {
    classQuests.push(
      q("class-ttf-1", "Academy Block I", "08:00 – 10:30 class attendance", "class", "normal", {
        scheduledTime: "08:00",
        dayOfWeek: [2, 4, 5],
      }),
      q("class-ttf-2", "Academy Block II", "14:50 – 17:25 class attendance", "class", "hard", {
        scheduledTime: "14:50",
        dayOfWeek: [2, 4, 5],
      })
    );
  }

  const study: Quest[] = [
    q("review-notes", "Field Report", "Review today's class notes", "study", "normal", {
      statBoost: { knowledge: 2 },
    }),
    q("practice-questions", "Combat Drills", "Solve practice questions (30+ min)", "study", "hard", {
      durationMinutes: 30,
      maxProgress: 30,
      statBoost: { intelligence: 2, knowledge: 1 },
    }),
    q("revision", "Memory Sync", "Evening revision session (45 min)", "study", "hard", {
      durationMinutes: 45,
      statBoost: { knowledge: 2, consistency: 1 },
    }),
    q("no-phone", "Distraction Shield", "Zero phone during study blocks", "study", "extreme", {
      statBoost: { focus: 3, discipline: 2 },
    }),
    q("sleep-on-time", "Recovery Protocol", "Sleep by 22:30", "health", "normal", {
      scheduledTime: "22:30",
      statBoost: { endurance: 2, consistency: 1 },
    }),
    q("exercise", "Physical Training", "30 min exercise", "health", "normal", {
      durationMinutes: 30,
      statBoost: { strength: 2, endurance: 2 },
    }),
  ];

  if (isSun) {
    study.push(
      q("boss-mock", "⚔ BOSS FIGHT: Mock Exam", "Sunday full mock exam — CSCA simulation", "boss", "boss", {
        maxProgress: 1,
        xpReward: 800,
        statBoost: { knowledge: 5, intelligence: 5, focus: 3 },
      })
    );
  }

  return [...morning, ...classQuests, ...study];
}

export function shouldResetQuests(lastReset: string): boolean {
  const today = new Date().toDateString();
  return lastReset !== today;
}
