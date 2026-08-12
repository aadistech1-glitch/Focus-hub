
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Target, Clock, Shield } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface DailyGoalsProps {
  tasksCompletedToday: number;
  totalTasks: number;
  focusTimeToday: number;
  focusGoal: number;
  onSetFocusGoal: (minutes: number) => void;
}

export default function DailyGoals({ 
    tasksCompletedToday, 
    totalTasks,
    focusTimeToday,
    focusGoal,
    onSetFocusGoal 
}: DailyGoalsProps) {
  const { toast } = useToast();
  const [newFocusGoal, setNewFocusGoal] = useState(focusGoal.toString());

  const taskProgress = totalTasks > 0 ? (tasksCompletedToday / totalTasks) * 100 : 0;
  const focusProgress = focusGoal > 0 ? (focusTimeToday / focusGoal) * 100 : 0;

  const handleGoalSubmit = () => {
    const goal = parseInt(newFocusGoal, 10);
    if (!isNaN(goal) && goal > 0) {
      onSetFocusGoal(goal);
      toast({ title: 'Focus Goal Updated' });
    }
  };

  return (
    <Card className="border-2 border-primary/10">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-black font-headline uppercase italic">Daily Intentions</CardTitle>
        <Target className="h-4 w-4 text-primary" />
      </CardHeader>
      <CardContent className="space-y-6 pt-4">
        <div className="space-y-3">
          <div className="flex justify-between items-baseline">
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                <Shield className="h-3 w-3" /> Quest Progress
            </p>
            <p className="text-xs font-black">{tasksCompletedToday} / {totalTasks}</p>
          </div>
          <Progress value={taskProgress} className="h-2 bg-secondary" />
        </div>
        <div className="space-y-3">
          <div className="flex justify-between items-baseline">
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                <Clock className="h-3 w-3" /> Focus Channeling
            </p>
            <p className="text-xs font-black">{Math.floor(focusTimeToday)} / {focusGoal} MIN</p>
          </div>
          <Progress value={focusProgress} className="h-2 bg-secondary" />
        </div>
      </CardContent>
      <CardFooter className="flex-col items-stretch space-y-2 border-t bg-muted/5 pt-4">
        <div className="flex gap-2">
          <Input 
            type="number" 
            value={newFocusGoal}
            onChange={(e) => setNewFocusGoal(e.target.value)}
            placeholder="Focus goal (mins)"
            className="h-8 text-xs font-bold"
          />
          <Button onClick={handleGoalSubmit} size="sm" className="font-black uppercase italic text-[10px]">Update</Button>
        </div>
      </CardFooter>
    </Card>
  );
}
