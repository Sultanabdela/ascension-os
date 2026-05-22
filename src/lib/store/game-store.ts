"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { getLocalStorage, LOCAL_STORAGE_KEY } from "@/lib/storage/local-storage";
import { MOTIVATIONAL_MESSAGES, PENALTY_XP, COMBO_MULTIPLIERS } from "@/lib/constants/game";
import { DEFAULT_EXAM_SUBJECTS } from "@/lib/game/exam";
import { generateDailyQuests, shouldResetQuests } from "@/lib/game/quests";
import { applyComboBonus, getLevelFromXp, getRankFromLevel, getXpProgress } from "@/lib/game/xp";
import type {
  Achievement,
  CharacterStats,
  FocusSession,
  GameState,
  Quest,
  SystemNotification,
  UserProfile,
  XPEvent,
} from "@/lib/types";

const DEFAULT_STATS: CharacterStats = {
  knowledge: 12,
  discipline: 15,
  focus: 10,
  endurance: 8,
  intelligence: 11,
  consistency: 9,
  strength: 7,
};

const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  { id: "first-quest", title: "First Blood", description: "Complete your first quest", icon: "⚔", unlocked: false, xpBonus: 100 },
  { id: "streak-7", title: "Week Warrior", description: "7-day streak", icon: "🔥", unlocked: false, xpBonus: 300 },
  { id: "focus-10", title: "Deep Diver", description: "10 focus sessions", icon: "🎯", unlocked: false, xpBonus: 200 },
  { id: "boss-slayer", title: "Boss Slayer", description: "Complete a Sunday mock exam", icon: "👹", unlocked: false, xpBonus: 500 },
  { id: "level-10", title: "Rising Hunter", description: "Reach level 10", icon: "⬆", unlocked: false, xpBonus: 400 },
];

interface GameActions {
  login: (email: string, codename: string) => void;
  logout: () => void;
  register: (email: string, codename: string, password: string) => void;
  refreshDailyQuests: () => void;
  completeQuest: (questId: string) => void;
  updateQuestProgress: (questId: string, progress: number) => void;
  addXp: (amount: number, reason: string) => void;
  applyPenalty: (type: keyof typeof PENALTY_XP) => void;
  spendSkillPoint: (stat: keyof CharacterStats) => void;
  startFocusSession: (type: "pomodoro" | "deep_work", minutes: number) => void;
  endFocusSession: (sessionId: string, completed: boolean) => void;
  dismissLevelUp: () => void;
  dismissBossFight: () => void;
  markNotificationRead: (id: string) => void;
  getMotivationalMessage: () => string;
}

type Store = GameState & GameActions;

function createDefaultUser(codename: string): UserProfile {
  return {
    id: crypto.randomUUID(),
    codename,
    title: "Awakened",
    avatar: "🗡",
    level: 1,
    xp: 0,
    skillPoints: 3,
    rank: "E",
    stats: { ...DEFAULT_STATS },
    streak: 0,
    comboMultiplier: 1,
    studyHoursTotal: 0,
    focusMinutesTotal: 0,
    createdAt: new Date().toISOString(),
  };
}

function pushNotification(
  notifications: SystemNotification[],
  n: Omit<SystemNotification, "id" | "timestamp" | "read">
): SystemNotification[] {
  return [
    {
      ...n,
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      read: false,
    },
    ...notifications.slice(0, 20),
  ];
}

export const useGameStore = create<Store>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      quests: generateDailyQuests(new Date().getDay()),
      achievements: DEFAULT_ACHIEVEMENTS,
      examSubjects: DEFAULT_EXAM_SUBJECTS,
      focusSessions: [],
      xpHistory: [],
      dailyReports: [],
      lastQuestReset: new Date().toDateString(),
      notifications: [],
      levelUpPending: false,
      showBossFight: false,

      login: (email, codename) => {
        const existing = get().user;
        const user = existing ?? createDefaultUser(codename || email.split("@")[0]);
        set({
          user: { ...user, codename: codename || user.codename },
          isAuthenticated: true,
        });
        get().refreshDailyQuests();
      },

      register: (email, codename) => {
        const user = createDefaultUser(codename || email.split("@")[0]);
        set({
          user,
          isAuthenticated: true,
          quests: generateDailyQuests(new Date().getDay()),
          notifications: pushNotification([], {
            type: "alert",
            title: "SYSTEM ALERT",
            message: "Player registered. Daily quests initialized. Begin your ascension.",
          }),
        });
      },

      logout: () =>
        set({ isAuthenticated: false }),

      refreshDailyQuests: () => {
        const { lastQuestReset } = get();
        if (shouldResetQuests(lastQuestReset)) {
          const day = new Date().getDay();
          const quests = generateDailyQuests(day);
          set({
            quests,
            lastQuestReset: new Date().toDateString(),
            showBossFight: day === 0,
          });
        }
      },

      completeQuest: (questId) => {
        const state = get();
        if (!state.user) return;
        const quest = state.quests.find((q) => q.id === questId);
        if (!quest || quest.completed) return;

        const xp = applyComboBonus(quest.xpReward, state.user.comboMultiplier);
        const updatedQuests = state.quests.map((q) =>
          q.id === questId ? { ...q, completed: true, progress: q.maxProgress } : q
        );

        const completedToday = updatedQuests.filter((q) => q.completed).length;
        const allDone = updatedQuests.every((q) => q.completed);
        const newStreak = allDone ? state.user.streak + 1 : state.user.streak;
        const comboIdx = Math.min(COMBO_MULTIPLIERS.length - 1, Math.floor(newStreak / 3));
        const comboMultiplier = COMBO_MULTIPLIERS[comboIdx];

        let stats = { ...state.user.stats };
        if (quest.statBoost) {
          for (const [k, v] of Object.entries(quest.statBoost)) {
            const key = k as keyof CharacterStats;
            stats[key] = Math.min(100, stats[key] + (v ?? 0));
          }
        }

        const newXp = state.user.xp + xp;
        const newLevel = getLevelFromXp(newXp);
        const leveledUp = newLevel > state.user.level;

        let achievements = [...state.achievements];
        if (completedToday === 1) {
          achievements = achievements.map((a) =>
            a.id === "first-quest" ? { ...a, unlocked: true, unlockedAt: new Date().toISOString() } : a
          );
        }
        if (quest.category === "boss") {
          achievements = achievements.map((a) =>
            a.id === "boss-slayer" ? { ...a, unlocked: true, unlockedAt: new Date().toISOString() } : a
          );
          set({ showBossFight: true });
        }
        if (newLevel >= 10) {
          achievements = achievements.map((a) =>
            a.id === "level-10" ? { ...a, unlocked: true, unlockedAt: new Date().toISOString() } : a
          );
        }

        const xpEvent: XPEvent = {
          id: crypto.randomUUID(),
          amount: xp,
          reason: `Quest: ${quest.title}`,
          type: "gain",
          timestamp: new Date().toISOString(),
        };

        set({
          quests: updatedQuests,
          achievements,
          user: {
            ...state.user,
            xp: newXp,
            level: newLevel,
            rank: getRankFromLevel(newLevel),
            streak: newStreak,
            comboMultiplier,
            stats,
            studyHoursTotal:
              quest.category === "study"
                ? state.user.studyHoursTotal + (quest.durationMinutes ?? 30) / 60
                : state.user.studyHoursTotal,
          },
          xpHistory: [xpEvent, ...state.xpHistory].slice(0, 100),
          levelUpPending: leveledUp,
          notifications: pushNotification(state.notifications, {
            type: leveledUp ? "level_up" : "success",
            title: leveledUp ? "LEVEL UP!" : "QUEST COMPLETE",
            message: leveledUp
              ? `You reached Level ${newLevel}. Rank: ${getRankFromLevel(newLevel)}`
              : `+${xp} XP — ${quest.title}`,
          }),
        });
      },

      updateQuestProgress: (questId, progress) => {
        set({
          quests: get().quests.map((q) =>
            q.id === questId
              ? { ...q, progress: Math.min(progress, q.maxProgress) }
              : q
          ),
        });
      },

      addXp: (amount, reason) => {
        const state = get();
        if (!state.user) return;
        const newXp = Math.max(0, state.user.xp + amount);
        const newLevel = getLevelFromXp(newXp);
        const leveledUp = newLevel > state.user.level;
        set({
          user: {
            ...state.user,
            xp: newXp,
            level: newLevel,
            rank: getRankFromLevel(newLevel),
          },
          xpHistory: [
            {
              id: crypto.randomUUID(),
              amount,
              reason,
              type: (amount >= 0 ? "gain" : "penalty") as XPEvent["type"],
              timestamp: new Date().toISOString(),
            },
            ...state.xpHistory,
          ].slice(0, 100),
          levelUpPending: leveledUp || state.levelUpPending,
          notifications: pushNotification(state.notifications, {
            type: amount >= 0 ? "success" : "penalty",
            title: amount >= 0 ? "XP GAINED" : "PENALTY",
            message: `${amount >= 0 ? "+" : ""}${amount} XP — ${reason}`,
          }),
        });
      },

      applyPenalty: (type) => {
        get().addXp(PENALTY_XP[type], `Penalty: ${type}`);
      },

      spendSkillPoint: (stat) => {
        const state = get();
        if (!state.user || state.user.skillPoints < 1) return;
        if (state.user.stats[stat] >= 100) return;
        set({
          user: {
            ...state.user,
            skillPoints: state.user.skillPoints - 1,
            stats: {
              ...state.user.stats,
              [stat]: state.user.stats[stat] + 3,
            },
          },
        });
      },

      startFocusSession: (type, minutes) => {
        const session: FocusSession = {
          id: crypto.randomUUID(),
          startedAt: new Date().toISOString(),
          durationMinutes: minutes,
          type,
          xpEarned: 0,
          completed: false,
        };
        set({ focusSessions: [session, ...get().focusSessions] });
      },

      endFocusSession: (sessionId, completed) => {
        const state = get();
        if (!state.user) return;
        const session = state.focusSessions.find((s) => s.id === sessionId);
        if (!session) return;
        const xp = completed
          ? applyComboBonus(session.type === "deep_work" ? 150 : 75, state.user.comboMultiplier)
          : 0;

        const focusSessions = state.focusSessions.map((s) =>
          s.id === sessionId
            ? { ...s, endedAt: new Date().toISOString(), completed, xpEarned: xp }
            : s
        );

        if (completed && xp > 0) {
          const newXp = state.user.xp + xp;
          const newLevel = getLevelFromXp(newXp);
          const focusCount = focusSessions.filter((s) => s.completed).length;
          let achievements = state.achievements;
          if (focusCount >= 10) {
            achievements = achievements.map((a) =>
              a.id === "focus-10" ? { ...a, unlocked: true, unlockedAt: new Date().toISOString() } : a
            );
          }
          const xpEvent: XPEvent = {
            id: crypto.randomUUID(),
            amount: xp,
            reason: `Focus: ${session.type}`,
            type: "gain",
            timestamp: new Date().toISOString(),
          };
          set({
            focusSessions,
            achievements,
            user: {
              ...state.user,
              xp: newXp,
              level: newLevel,
              rank: getRankFromLevel(newLevel),
              focusMinutesTotal: state.user.focusMinutesTotal + session.durationMinutes,
              stats: {
                ...state.user.stats,
                focus: Math.min(100, state.user.stats.focus + 2),
              },
            },
            xpHistory: [xpEvent, ...state.xpHistory].slice(0, 100),
            levelUpPending: newLevel > state.user.level,
            notifications: pushNotification(state.notifications, {
              type: "success",
              title: "FOCUS COMPLETE",
              message: `+${xp} XP — ${session.durationMinutes} min ${session.type}`,
            }),
          });
        } else {
          set({ focusSessions });
        }
      },

      dismissLevelUp: () => set({ levelUpPending: false }),
      dismissBossFight: () => set({ showBossFight: false }),
      markNotificationRead: (id) =>
        set({
          notifications: get().notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        }),
      getMotivationalMessage: () =>
        MOTIVATIONAL_MESSAGES[Math.floor(Math.random() * MOTIVATIONAL_MESSAGES.length)],
    }),
    {
      name: LOCAL_STORAGE_KEY,
      storage: createJSONStorage(() => getLocalStorage()),
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        quests: state.quests,
        achievements: state.achievements,
        examSubjects: state.examSubjects,
        focusSessions: state.focusSessions,
        xpHistory: state.xpHistory,
        dailyReports: state.dailyReports,
        lastQuestReset: state.lastQuestReset,
        notifications: state.notifications,
      }),
    }
  )
);

export function useXpProgress() {
  const xp = useGameStore((s) => s.user?.xp ?? 0);
  return getXpProgress(xp);
}
