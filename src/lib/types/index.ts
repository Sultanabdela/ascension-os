export type StatKey =
  | "knowledge"
  | "discipline"
  | "focus"
  | "endurance"
  | "intelligence"
  | "consistency"
  | "strength";

export type Rank = "E" | "D" | "C" | "B" | "A" | "S" | "MONARCH";

export type QuestCategory =
  | "morning"
  | "class"
  | "study"
  | "health"
  | "boss"
  | "penalty";

export type QuestDifficulty = "easy" | "normal" | "hard" | "extreme" | "boss";

export type TopicStatus = "weak" | "moderate" | "strong";

export interface CharacterStats {
  knowledge: number;
  discipline: number;
  focus: number;
  endurance: number;
  intelligence: number;
  consistency: number;
  strength: number;
}

export interface UserProfile {
  id: string;
  codename: string;
  title: string;
  avatar: string;
  level: number;
  xp: number;
  skillPoints: number;
  rank: Rank;
  stats: CharacterStats;
  streak: number;
  comboMultiplier: number;
  studyHoursTotal: number;
  focusMinutesTotal: number;
  createdAt: string;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  category: QuestCategory;
  difficulty: QuestDifficulty;
  xpReward: number;
  statBoost?: Partial<CharacterStats>;
  scheduledTime?: string;
  durationMinutes?: number;
  completed: boolean;
  progress: number;
  maxProgress: number;
  streakEligible: boolean;
  dayOfWeek?: number[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  xpBonus: number;
}

export interface ExamSubject {
  id: string;
  name: string;
  mastery: number;
  topics: ExamTopic[];
}

export interface ExamTopic {
  id: string;
  name: string;
  status: TopicStatus;
  mastery: number;
}

export interface FocusSession {
  id: string;
  startedAt: string;
  endedAt?: string;
  durationMinutes: number;
  type: "pomodoro" | "deep_work";
  xpEarned: number;
  completed: boolean;
}

export interface XPEvent {
  id: string;
  amount: number;
  reason: string;
  type: "gain" | "penalty";
  timestamp: string;
}

export interface DailyReport {
  date: string;
  xpGained: number;
  xpLost: number;
  questsCompleted: number;
  studyMinutes: number;
  focusMinutes: number;
}

export interface GameState {
  user: UserProfile | null;
  isAuthenticated: boolean;
  quests: Quest[];
  achievements: Achievement[];
  examSubjects: ExamSubject[];
  focusSessions: FocusSession[];
  xpHistory: XPEvent[];
  dailyReports: DailyReport[];
  lastQuestReset: string;
  notifications: SystemNotification[];
  levelUpPending: boolean;
  showBossFight: boolean;
}

export interface SystemNotification {
  id: string;
  type: "alert" | "success" | "level_up" | "boss" | "penalty";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}
