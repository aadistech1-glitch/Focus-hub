import type { Achievement } from './types';

export const achievements: Achievement[] = [
  {
    id: 'first_quest',
    name: 'First Quest',
    description: 'Complete your first task.',
    icon: 'Medal',
    threshold: 1,
    metric: 'tasksCompleted',
  },
  {
    id: 'five_quests',
    name: 'Quest Novice',
    description: 'Complete 5 tasks.',
    icon: 'CheckCircle',
    threshold: 5,
    metric: 'tasksCompleted',
  },
  {
    id: 'ten_quests',
    name: 'Quest Adept',
    description: 'Complete 10 tasks.',
    icon: 'Target',
    threshold: 10,
    metric: 'tasksCompleted',
  },
    {
    id: 'pomodoro_initiate',
    name: 'Focus Initiate',
    description: 'Complete your first Pomodoro session.',
    icon: 'Brain',
    threshold: 1,
    metric: 'pomodoroSessions',
  },
  {
    id: 'three_day_streak',
    name: 'Steady Hand',
    description: 'Maintain a 3-day streak.',
    icon: 'Flame',
    threshold: 3,
    metric: 'streak',
  },
  {
    id: 'boss_slayer',
    name: 'Boss Slayer',
    description: 'Defeat your first Boss Quest.',
    icon: 'ShieldCheck',
    threshold: 1,
    metric: 'bossesDefeated',
  },
];
