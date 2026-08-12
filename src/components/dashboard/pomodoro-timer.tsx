
'use client';

import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Timer, Play, Pause, RefreshCw, Zap, Snowflake, Coins, Sparkles, Sword, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { TimerMode } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import FocusTotem from './focus-totem';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Progress } from '../ui/progress';

const TIME_OPTIONS: Omit<Record<TimerMode, number>, 'custom' | 'customBreak'> = {
  pomodoro: 25 * 60,
  deepFocus: 50 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
};

interface PomodoroTimerProps {
  mana: number;
  onUseSpell: (cost: number, name: string, effect: string) => boolean;
  onSessionComplete: (mode: TimerMode, durationInSeconds: number) => void;
  onStateChange: (state: { isActive: boolean; mode: TimerMode }) => void;
  level: number;
  isPowerUpActive?: boolean;
}

export default function PomodoroTimer({ mana, onUseSpell, onSessionComplete, onStateChange, level, isPowerUpActive }: PomodoroTimerProps) {
  const [mode, setMode] = useState<TimerMode>('pomodoro');
  const [timeRemaining, setTimeRemaining] = useState(TIME_OPTIONS.pomodoro);
  const [isActive, setIsActive] = useState(false);
  
  const [isFrozen, setIsFrozen] = useState(false);
  const [isSurging, setIsSurging] = useState(false);

  // Boss Battle Logic
  const [bossHP, setBossHP] = useState(100);
  const [isBossActive, setIsBossActive] = useState(false);

  useEffect(() => {
    onStateChange({ isActive, mode });
  }, [isActive, mode, onStateChange]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleModeChange = useCallback((newMode: TimerMode) => {
    setIsActive(false);
    setMode(newMode);
    setTimeRemaining(TIME_OPTIONS[newMode as keyof typeof TIME_OPTIONS] || 25 * 60);
    setIsFrozen(false);
    setIsSurging(false);
    setIsBossActive(newMode === 'pomodoro' || newMode === 'deepFocus');
    setBossHP(100);
  }, []);

  const completeSession = useCallback(() => {
    onSessionComplete(mode, timeRemaining);
    setIsActive(false);
    setIsFrozen(false);
    setIsSurging(false);
    if (mode === 'pomodoro' || mode === 'deepFocus') {
      handleModeChange('shortBreak');
    } else {
      handleModeChange('pomodoro');
    }
  }, [mode, onSessionComplete, handleModeChange, timeRemaining]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && timeRemaining > 0 && !isFrozen) {
      interval = setInterval(() => {
        setTimeRemaining(time => time - 1);
        if (isBossActive) {
          const totalTime = TIME_OPTIONS[mode as keyof typeof TIME_OPTIONS] || 1;
          const progress = (timeRemaining / totalTime) * 100;
          setBossHP(progress);
        }
      }, 1000);
    } else if (isActive && timeRemaining === 0) {
      completeSession();
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeRemaining, completeSession, isFrozen, isBossActive, mode]);

  const castSpell = (cost: number, name: string, effect: string, action: () => void) => {
    if (onUseSpell(cost, name, effect)) {
      action();
    }
  };

  return (
    <Card className={cn(
      "relative overflow-hidden transition-all duration-500 border-4", 
      isFrozen && "border-blue-500 shadow-[0_0_40px_rgba(59,130,246,0.6)]", 
      isSurging && "border-purple-500 shadow-[0_0_40px_rgba(168,85,247,0.6)]",
      isPowerUpActive && !isFrozen && !isSurging && "border-yellow-500 shadow-[0_0_30px_rgba(234,179,8,0.4)]",
      !isFrozen && !isSurging && !isPowerUpActive && "border-primary/20"
    )}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 border-b bg-muted/5">
        <CardTitle className="text-sm font-black font-headline uppercase italic flex items-center gap-2">
          <Timer className="h-4 w-4 text-primary" /> Spellweaver Altar
        </CardTitle>
        <TooltipProvider>
          <div className="flex gap-1">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="h-7 w-7 text-blue-400" onClick={() => castSpell(30, 'Chronos Freeze', 'freeze', () => {
                  setIsFrozen(true);
                  setTimeout(() => setIsFrozen(false), 15000);
                })} disabled={!isActive || isFrozen}><Snowflake className="h-4 w-4" /></Button>
              </TooltipTrigger>
              <TooltipContent><p className="text-[10px] font-bold">Chronos Freeze (30 Mana): Stop time for 15s</p></TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="h-7 w-7 text-purple-400" onClick={() => castSpell(50, 'Arcane Surge', 'surge', () => {
                  setIsSurging(true);
                  setTimeout(() => setIsSurging(false), 60000);
                })} disabled={!isActive || isSurging}><Zap className="h-4 w-4" /></Button>
              </TooltipTrigger>
              <TooltipContent><p className="text-[10px] font-bold">Arcane Surge (50 Mana): 2x XP for 1m</p></TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="h-7 w-7 text-yellow-500" onClick={() => castSpell(40, 'Midas Transmute', 'transmute', () => {})} disabled={mana < 40}><Coins className="h-4 w-4" /></Button>
              </TooltipTrigger>
              <TooltipContent><p className="text-[10px] font-bold">Midas Transmute (40 Mana): Convert Mana to Gold</p></TooltipContent>
            </Tooltip>

             <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="h-7 w-7 text-emerald-500" onClick={() => castSpell(60, 'Oracle Sight', 'oracle', () => {})} disabled={mana < 60}><Sparkles className="h-4 w-4" /></Button>
              </TooltipTrigger>
              <TooltipContent><p className="text-[10px] font-bold">Oracle Sight (60 Mana): Chance to finish a Boss Task</p></TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      </CardHeader>
      <CardContent className="text-center flex flex-col items-center pt-8">
        
        <AnimatePresence>
          {isBossActive && (
            <motion.div 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="w-full mb-6 px-4"
            >
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-destructive flex items-center gap-1">Focus Boss <Sword className="h-3 w-3" /></span>
                <span className="text-xs font-black tabular-nums text-destructive">{Math.round(bossHP)}%</span>
              </div>
              <Progress value={bossHP} className="h-3 bg-destructive/20 [&>div]:bg-destructive shadow-[0_0_15px_rgba(239,68,68,0.3)]" />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mb-8 scale-110">
          <FocusTotem isActive={isActive} level={level} isFrozen={isFrozen} isSurging={isSurging} />
        </div>

        <div className="flex justify-center flex-wrap gap-2 mb-6">
          {['pomodoro', 'deepFocus', 'shortBreak', 'longBreak'].map((m) => (
            <Button 
              key={m} 
              variant={mode === m ? 'secondary' : 'ghost'} 
              size="sm" 
              className="text-[10px] h-7 px-3 uppercase font-black tracking-tighter" 
              onClick={() => handleModeChange(m as TimerMode)}
            >
              {m}
            </Button>
          ))}
        </div>

        <div className="my-2">
          <motion.p
            className={cn(
              "text-6xl font-black font-headline tabular-nums tracking-tighter italic", 
              isFrozen ? "text-blue-400" : isPowerUpActive ? "text-yellow-500" : "text-primary"
            )}
            key={mode}
            animate={{ scale: isActive && !isFrozen ? [1, 1.05, 1] : 1 }}
            transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
          >
            {formatTime(timeRemaining)}
          </motion.p>
          <div className="flex gap-1 justify-center mt-3 h-6">
            <AnimatePresence>
              {isFrozen && (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                  <Badge className="bg-blue-500 text-white text-[9px] uppercase font-black tracking-widest animate-pulse">TIME FROZEN</Badge>
                </motion.div>
              )}
              {isSurging && (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                  <Badge className="bg-purple-500 text-white text-[9px] uppercase font-black tracking-widest animate-bounce">MANA SURGE x2</Badge>
                </motion.div>
              )}
              {isPowerUpActive && !isFrozen && !isSurging && (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                  <Badge className="bg-yellow-500 text-black text-[9px] uppercase font-black tracking-widest">BOOST ACTIVE</Badge>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-center space-x-3 pb-8">
        <Button variant="outline" size="icon" onClick={() => { setIsActive(false); setTimeRemaining(TIME_OPTIONS[mode as keyof typeof TIME_OPTIONS] || 25*60); setIsFrozen(false); setIsSurging(false); setBossHP(100); }} className="h-12 w-12 border-2">
          <RefreshCw className="h-5 w-5" />
        </Button>
        <Button size="lg" onClick={() => setIsActive(!isActive)} className="w-48 h-12 bg-primary hover:bg-primary/90 font-black uppercase italic tracking-wider text-lg shadow-xl shadow-primary/20">
          {isActive ? <Pause /> : <Play />}
          <span className="ml-2">{isActive ? 'Channeling' : 'Initiate'}</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
