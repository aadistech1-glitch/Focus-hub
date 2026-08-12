
'use client';

import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lightbulb, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const tips = [
    "Try the Pomodoro Technique: 25 minutes of focused work, then a 5-minute break.",
    "Break down large tasks into smaller, manageable sub-tasks.",
    "The 2-Minute Rule: If a task takes less than two minutes, do it right now.",
    "Hydration Boost: Drinking water can improve focus by up to 14%.",
    "20-20-20 Rule: Every 20 minutes, look at something 20 feet away for 20 seconds.",
    "Eat the Frog: Tackle your most difficult or daunting task first thing in the morning.",
    "Deep Work: Eliminate all distractions and focus purely on one complex task for 60-90 minutes.",
    "Physical Movement: A quick 5-minute stretch between sessions re-energizes the brain.",
];

export default function FocusTipCard() {
  const [tip, setTip] = useState('');

  const fetchTip = useCallback(() => {
    const randomIndex = Math.floor(Math.random() * tips.length);
    setTip(tips[randomIndex]);
  }, []);

  useEffect(() => {
    fetchTip();
  }, [fetchTip]);

  return (
    <Card className="border-2 border-primary/10">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-black font-headline uppercase italic">Sage's Wisdom</CardTitle>
        <Lightbulb className="h-4 w-4 text-yellow-500 animate-pulse" />
      </CardHeader>
      <CardContent className="h-24 flex items-center justify-center p-6">
        <AnimatePresence mode="wait">
          <motion.p
            key={tip}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-center text-xs font-bold italic leading-relaxed"
          >
            "{tip}"
          </motion.p>
        </AnimatePresence>
      </CardContent>
      <CardFooter className="pt-0">
        <Button
          variant="ghost"
          size="sm"
          className="w-full text-[10px] font-black uppercase tracking-widest text-muted-foreground"
          onClick={fetchTip}
        >
          <RefreshCw className="mr-2 h-3 w-3" />
          Seek New Counsel
        </Button>
      </CardFooter>
    </Card>
  );
}
