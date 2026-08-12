'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import type { UnlockedAchievement } from '@/lib/types';
import { Trophy, Medal, CheckCircle, Brain, Target, Flame, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';

const achievementIcons: Record<string, React.ReactNode> = {
  Medal: <Medal className="h-8 w-8 text-yellow-500" />,
  CheckCircle: <CheckCircle className="h-8 w-8 text-green-500" />,
  Target: <Target className="h-8 w-8 text-blue-500" />,
  Brain: <Brain className="h-8 w-8 text-purple-500" />,
  Flame: <Flame className="h-8 w-8 text-orange-500" />,
  ShieldCheck: <ShieldCheck className="h-8 w-8 text-indigo-500" />,
};

interface AchievementsProps {
  unlockedAchievements: UnlockedAchievement[];
}

export default function Achievements({ unlockedAchievements }: AchievementsProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-medium font-headline">Achievements</CardTitle>
        <Trophy className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {unlockedAchievements.length === 0 ? (
          <p className="text-sm text-muted-foreground pt-2">Complete quests and challenges to unlock achievements!</p>
        ) : (
          <TooltipProvider>
            <div className="flex space-x-4 pt-2">
              {unlockedAchievements.map((ach, index) => (
                <Tooltip key={ach.id}>
                  <TooltipTrigger asChild>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-2 bg-secondary rounded-full"
                       whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      {achievementIcons[ach.icon]}
                    </motion.div>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="font-bold">{ach.name}</p>
                    <p className="text-sm text-muted-foreground">{ach.description}</p>
                    <p className="text-xs text-muted-foreground/80 mt-1">
                      Unlocked: {format(new Date(ach.unlockedAt), "MMM d, yyyy 'at' h:mm a")}
                    </p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>
          </TooltipProvider>
        )}
      </CardContent>
    </Card>
  );
}
