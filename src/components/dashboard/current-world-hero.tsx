'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trees, Mountain, Shield, Cloud, Landmark, Sun, 
  CloudRain, CloudLightning, Moon, Bird, ChevronLeft, ChevronRight,
  Sparkles, Zap, Flame
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState, useEffect, useMemo } from 'react';

interface WorldConfig {
  id: string;
  name: string;
  description: string;
  color: string;
  overlay: string;
  icon: React.ElementType;
  minLevel: number;
}

const worldConfigs: WorldConfig[] = [
  {
    id: 'woods',
    name: 'Whispering Woods',
    description: 'A sanctuary of growth where every leaf whispers a secret of productivity.',
    color: 'bg-emerald-950',
    overlay: 'from-emerald-500/30 to-transparent',
    icon: Trees,
    minLevel: 1,
  },
  {
    id: 'summit',
    name: "Scholar's Summit",
    description: 'The air is thin and clear, perfect for high-altitude deep work.',
    color: 'bg-blue-950',
    overlay: 'from-blue-500/20 to-transparent',
    icon: Mountain,
    minLevel: 6,
  },
  {
    id: 'caverns',
    name: 'Crystal Caverns',
    description: 'Glow with the inner light of focus in the depths of determination.',
    color: 'bg-indigo-950',
    overlay: 'from-purple-500/20 to-transparent',
    icon: Shield,
    minLevel: 11,
  },
  {
    id: 'expanse',
    name: 'Ethereal Expanse',
    description: 'Transcend the ordinary in a realm where thoughts take flight.',
    color: 'bg-rose-950',
    overlay: 'from-pink-500/20 to-transparent',
    icon: Cloud,
    minLevel: 16,
  },
  {
    id: 'citadel',
    name: 'Citadel of Focus',
    description: 'The ultimate destination for a master of the productive arts.',
    color: 'bg-amber-950',
    overlay: 'from-yellow-500/20 to-transparent',
    icon: Landmark,
    minLevel: 21,
  },
];

function ForestScene() {
    const [mounted, setMounted] = useState(false);
    const grassData = useMemo(() => [...Array(12)].map(() => Math.random() * 40 + 20), []);
    const fireflyData = useMemo(() => [...Array(15)].map(() => ({
        x: Math.random() * 100 + '%',
        y: Math.random() * 100 + '%',
        delay: Math.random() * 5,
        duration: Math.random() * 3 + 2
    })), []);

    useEffect(() => setMounted(true), []);
    if (!mounted) return null;

    return (
        <div className="absolute inset-0 overflow-hidden">
            <div className="absolute bottom-0 w-full flex justify-around opacity-40">
                {[...Array(6)].map((_, i) => (
                    <motion.div key={i} animate={{ skewX: [0, 1, 0] }} transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}>
                        <Trees className="h-48 w-48 text-emerald-900" />
                    </motion.div>
                ))}
            </div>
            <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-emerald-900/60 to-transparent" />
            <div className="absolute bottom-4 w-full flex justify-around items-end">
                {grassData.map((h, i) => (
                    <motion.div key={i} className="w-1 bg-emerald-500/40 rounded-full" style={{ height: `${h}px` }} animate={{ rotate: [-2, 2, -2] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }} />
                ))}
            </div>
            {fireflyData.map((data, i) => (
                <motion.div key={i} className="absolute w-1 h-1 bg-emerald-300 rounded-full blur-[1px]" initial={{ x: data.x, y: data.y, opacity: 0 }} animate={{ y: [0, -20, 0], x: [0, 10, 0], opacity: [0, 0.8, 0], scale: [1, 1.5, 1] }} transition={{ duration: data.duration, repeat: Infinity, delay: data.delay }} />
            ))}
        </div>
    );
}

function MountainScene() {
    return (
        <div className="absolute inset-0 overflow-hidden">
            <div className="absolute bottom-0 w-full flex justify-between opacity-30">
                <Mountain className="h-80 w-80 text-slate-800 -mb-20 ml-[-5%]" />
                <Mountain className="h-96 w-96 text-slate-900 -mb-20 mr-[-5%]" />
            </div>
            <motion.div 
                className="absolute top-20 w-full opacity-20"
                animate={{ x: [-100, 100] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
                <Cloud className="h-32 w-32 text-white ml-20" />
                <Cloud className="h-24 w-24 text-white ml-80 mt-10" />
            </motion.div>
        </div>
    );
}

function CaveScene() {
    return (
        <div className="absolute inset-0 overflow-hidden bg-black/40">
            <div className="absolute inset-0 flex flex-wrap gap-20 p-10 opacity-20">
                {[...Array(20)].map((_, i) => (
                    <Shield key={i} className="h-20 w-20 text-indigo-500 rotate-180" />
                ))}
            </div>
            <div className="absolute bottom-0 w-full h-full flex justify-around items-end">
                {[...Array(8)].map((_, i) => (
                    <motion.div 
                        key={i}
                        animate={{ opacity: [0.3, 0.7, 0.3], scale: [1, 1.1, 1] }}
                        transition={{ duration: 3 + i, repeat: Infinity }}
                        className="mb-[-20px]"
                    >
                        <Zap className="h-32 w-32 text-purple-500/40 blur-sm" />
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

function SkyScene() {
    return (
        <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 flex flex-col justify-around">
                {[...Array(3)].map((_, i) => (
                    <motion.div 
                        key={i}
                        className="w-full flex justify-around opacity-30"
                        animate={{ x: i % 2 === 0 ? [-50, 50] : [50, -50] }}
                        transition={{ duration: 15 + i * 5, repeat: Infinity, ease: "linear" }}
                    >
                        <Cloud className="h-20 w-20 text-rose-200" />
                        <Cloud className="h-32 w-32 text-pink-200" />
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

function CitadelScene() {
    return (
        <div className="absolute inset-0 overflow-hidden">
            <div className="absolute bottom-0 w-full flex justify-between px-20 opacity-40">
                <Landmark className="h-64 w-64 text-amber-900" />
                <Landmark className="h-64 w-64 text-amber-900" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
                <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="w-96 h-96 border-4 border-dashed border-amber-500/10 rounded-full"
                />
            </div>
        </div>
    );
}

export default function CurrentWorldHero({ level }: { level: number }) {
  const [weather, setWeather] = useState<'sunny' | 'rainy' | 'stormy'>('sunny');
  const [isNight, setIsNight] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const rainData = useMemo(() => [...Array(50)].map(() => ({
      left: `${Math.random() * 100}%`,
      delay: Math.random()
  })), []);
  
  useEffect(() => {
    setMounted(true);
    const hours = new Date().getHours();
    setIsNight(hours >= 20 || hours <= 6);
    
    const rand = Math.random();
    if (rand > 0.9) setWeather('stormy');
    else if (rand > 0.7) setWeather('rainy');
    else setWeather('sunny');

    // Default world index based on level
    const defaultIndex = worldConfigs.findIndex((w, i) => {
        const next = worldConfigs[i+1];
        return level >= w.minLevel && (!next || level < next.minLevel);
    });
    setCurrentIndex(defaultIndex === -1 ? 0 : defaultIndex);
  }, [level]);

  const config = worldConfigs[currentIndex];
  const Icon = config.icon;

  const cycleWorld = (dir: 'next' | 'prev') => {
      if (dir === 'next') {
          const nextIdx = (currentIndex + 1) % worldConfigs.length;
          if (level >= worldConfigs[nextIdx].minLevel) setCurrentIndex(nextIdx);
      } else {
          const prevIdx = (currentIndex - 1 + worldConfigs.length) % worldConfigs.length;
          if (level >= worldConfigs[prevIdx].minLevel) setCurrentIndex(prevIdx);
      }
  };

  return (
    <div className={cn(
        "relative w-full h-64 md:h-80 rounded-3xl overflow-hidden shadow-2xl mb-8 border-4 border-white/20 transition-all duration-1000", 
        isNight ? "bg-slate-950 brightness-50" : config.color
    )}>
      <AnimatePresence mode="wait">
        <motion.div
          key={config.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className={cn("absolute inset-0 bg-gradient-to-t", isNight ? "from-indigo-950 to-transparent" : config.overlay)}
        >
            {config.id === 'woods' && <ForestScene />}
            {config.id === 'summit' && <MountainScene />}
            {config.id === 'caverns' && <CaveScene />}
            {config.id === 'expanse' && <SkyScene />}
            {config.id === 'citadel' && <CitadelScene />}
        </motion.div>
      </AnimatePresence>

      {/* Dynamic Weather Layer */}
      {mounted && (
        <div className="absolute inset-0 pointer-events-none z-10">
            {weather === 'rainy' && (
            <div className="absolute inset-0 opacity-40">
                {rainData.map((data, i) => (
                    <motion.div
                    key={i}
                    className="absolute w-0.5 h-4 bg-white/40"
                    style={{ left: data.left, top: `-20px` }}
                    animate={{ y: [0, 600] }}
                    transition={{ duration: 0.8, repeat: Infinity, delay: data.delay, ease: "linear" }}
                    />
                ))}
            </div>
            )}
            {weather === 'stormy' && (
            <>
                <div className="absolute inset-0 opacity-60">
                    {rainData.map((data, i) => (
                        <motion.div
                        key={i}
                        className="absolute w-0.5 h-6 bg-blue-200/40"
                        style={{ left: data.left, top: `-20px` }}
                        animate={{ y: [0, 600], x: [0, -20] }}
                        transition={{ duration: 0.5, repeat: Infinity, delay: data.delay, ease: "linear" }}
                        />
                    ))}
                </div>
                <motion.div 
                    className="absolute inset-0 bg-white"
                    animate={{ opacity: [0, 0, 0.4, 0, 0.2, 0, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 4 }}
                />
            </>
            )}
        </div>
      )}

      {/* Hero Atmosphere UI */}
      <div className="relative h-full flex flex-col items-center justify-center text-center p-6 z-20">
        <div className="absolute top-4 right-4 flex gap-4">
           {isNight ? <Moon className="text-indigo-200 animate-pulse" /> : <Sun className="text-yellow-400 animate-spin-slow" />}
           {weather === 'sunny' && !isNight && <Bird className="text-white/50 animate-bounce" />}
           {weather === 'rainy' && <CloudRain className="text-blue-400 animate-bounce" />}
           {weather === 'stormy' && <CloudLightning className="text-yellow-500 animate-pulse" />}
        </div>

        {/* Navigation Arrows */}
        <div className="absolute inset-y-0 w-full flex justify-between items-center px-4">
            <Button 
                variant="ghost" 
                size="icon" 
                className="rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 text-white"
                onClick={() => cycleWorld('prev')}
                disabled={currentIndex === 0}
            >
                <ChevronLeft className="h-6 w-6" />
            </Button>
            <Button 
                variant="ghost" 
                size="icon" 
                className="rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 text-white"
                onClick={() => cycleWorld('next')}
                disabled={currentIndex === worldConfigs.length - 1 || level < worldConfigs[currentIndex + 1].minLevel}
            >
                <ChevronRight className="h-6 w-6" />
            </Button>
        </div>

        {/* Level Based Mount */}
        {level >= 10 && (
            <motion.div 
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="absolute top-1/2 left-10 -translate-y-1/2 hidden lg:block"
            >
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity }}>
                    <Bird className="h-16 w-16 text-primary drop-shadow-[0_0_10px_white]" />
                    <div className="text-[8px] font-black uppercase text-white bg-black/50 px-2 rounded-full mt-2">Swift Gryphon Mount</div>
                </motion.div>
            </motion.div>
        )}

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="p-4 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-4"
        >
          <Icon className="h-10 w-10 text-white" />
        </motion.div>
        
        <h2 className="text-3xl md:text-5xl font-black font-headline text-white uppercase italic tracking-tighter drop-shadow-lg">
          {config.name}
        </h2>
        
        <p className="text-sm md:text-base text-white/80 max-w-md font-bold italic mt-2">
          {config.description}
        </p>

        <div className="mt-6 px-4 py-1 bg-white/20 rounded-full text-[10px] font-black uppercase text-white tracking-widest border border-white/30 backdrop-blur-sm">
          {isNight ? "Night Cycle" : "Day Cycle"} • Weather: {weather} • Level {level}
        </div>
      </div>
    </div>
  );
}

import { Button } from '@/components/ui/button';
