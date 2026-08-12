
export interface SubTask {
  id: string;
  text: string;
  completed: boolean;
}

export type QuestRarity = 'Common' | 'Rare' | 'Epic' | 'Legendary';

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  category?: string;
  completedAt?: string | null;
  isHardMode?: boolean;
  isRecurring?: boolean;
  recurrence?: 'daily' | 'weekly';
  isBoss?: boolean;
  isBounty?: boolean;
  isFlash?: boolean;
  isDungeon?: boolean;
  isTimeAttack?: boolean;
  rarity?: QuestRarity;
  subTasks?: SubTask[];
  expiresAt?: string;
  isFlashExpired?: boolean;
}

export interface JournalEntry {
  id: string;
  date: string; // YYYY-MM-DD
  text: string;
  createdAt: string;
}

export type TimerMode = 'pomodoro' | 'deepFocus' | 'shortBreak' | 'longBreak' | 'custom' | 'customBreak';

export interface ActivePowerUp {
  id: string;
  expiresAt: string;
}

export interface Stats {
  userName: string;
  points: number;
  level: number;
  streak: number;
  mana: number;
  maxMana: number;
  coins: number;
  heroClass: HeroClass;
  skin: UISkin;
  sagaPoints: number;
  activeTitle: string;
  focusGoal: number;
  focusTimeToday: number;
  activePowerUps: ActivePowerUp[];
  prestigeLevel: number;
  specialization: 'none' | 'warrior' | 'mage' | 'rogue';
}

export type HeroClass = 'Warrior' | 'Mage' | 'Rogue';

export type UISkin = 'default' | 'cyberpunk' | 'retro' | 'parchment' | 'abyss' | 'sunset';

export interface GearItem {
  id: string;
  name: string;
  description: string;
  type: 'Weapon' | 'Armor' | 'Artifact';
  bonus: string;
  cost: number;
}

export interface Material {
  id: string;
  name: string;
  count: number;
  icon: string;
}

export interface SkillNode {
  id: string;
  name: string;
  description: string;
  cost: number;
  unlocked: boolean;
  dependencies: string[];
}

export type PetId = 'focus-blob' | 'cogni-cat' | 'scholar-owl' | 'zenith-dragon' | 'pixel-pup' | 'data-frog';

export interface AdventureOption {
    id: string;
    name: string;
    duration: number; // minutes
    minReward: number;
    maxReward: number;
    description: string;
}

export interface Adventure {
    active: boolean;
    name?: string;
    startTime?: string;
    returnTime?: string;
    optionId?: string;
}

export interface PowerUp {
    id: string;
    name: string;
    description: string;
    cost: number;
    type: 'instant' | 'timed';
    duration?: number;
    value?: number;
}

export interface UnlockedAchievement {
    id: string;
    name: string;
    description: string;
    icon: string;
    unlockedAt: string;
}

export interface Achievement {
    id: string;
    name: string;
    description: string;
    icon: string;
    threshold: number;
    metric: 'tasksCompleted' | 'pomodoroSessions' | 'streak' | 'bossesDefeated';
}
