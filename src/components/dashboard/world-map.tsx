
'use client';

import { motion } from 'framer-motion';
import { Trees, Mountain, Shield, Cloud, Landmark, Zap, Compass } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

interface Region {
  id: string;
  name: string;
  icon: React.ElementType;
  minLevel: number;
  maxLevel: number;
  color: string;
  accent: string;
  description: string;
}

const regions: Region[] = [
  { 
    id: 'woods', 
    name: 'Whispering Woods', 
    icon: Trees, 
    minLevel: 1, 
    maxLevel: 5, 
    color: 'from-emerald-900/40 via-green-900/20 to-transparent',
    accent: 'text-emerald-400',
    description: 'The journey begins under the ancient canopy.'
  },
  { 
    id: 'summit', 
    name: "Scholar's Summit", 
    icon: Mountain, 
    minLevel: 6, 
    maxLevel: 10, 
    color: 'from-blue-900/40 via-cyan-900/20 to-transparent',
    accent: 'text-cyan-400',
    description: 'Climb the peaks of knowledge and focus.'
  },
  { 
    id: 'caverns', 
    name: 'Crystal Caverns', 
    icon: Shield, 
    minLevel: 11, 
    maxLevel: 15, 
    color: 'from-indigo-900/40 via-purple-900/20 to-transparent',
    accent: 'text-indigo-400',
    description: 'Discover deep wisdom in the glowing depths.'
  },
  { 
    id: 'expanse', 
    name: 'Ethereal Expanse', 
    icon: Cloud, 
    minLevel: 16, 
    maxLevel: 20, 
    color: 'from-pink-900/40 via-rose-900/20 to-transparent',
    accent: 'text-rose-400',
    description: 'The clouds part for the master of focus.'
  },
  { 
    id: 'citadel', 
    name: 'Citadel of Focus', 
    icon: Landmark, 
    minLevel: 21, 
    maxLevel: 999, 
    color: 'from-amber-900/40 via-yellow-900/20 to-transparent',
    accent: 'text-amber-400',
    description: 'The ultimate destination for a master of the productive arts.'
  },
];

export default function WorldMap({ currentLevel }: { currentLevel: number }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const currentRegionIndex = regions.findIndex(r => currentLevel >= r.minLevel && currentLevel <= r.maxLevel);
  const activeIndex = currentRegionIndex === -1 ? (currentLevel > 20 ? regions.length - 1 : 0) : currentRegionIndex;
  const currentRegion = regions[activeIndex];

  return (
    <div className="relative w-full rounded-2xl border-2 border-primary/20 bg-black/40 overflow-hidden shadow-2xl backdrop-blur-md mb-6">
      {/* Background Atmosphere */}
      <motion.div 
        key={currentRegion.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={cn("absolute inset-0 bg-gradient-to-br transition-all duration-1000", currentRegion.color)} 
      />
      
      {/* Animated Particles */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        {mounted && [...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 3 + 1 + 'px',
              height: Math.random() * 3 + 1 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      <div className="relative p-6 sm:p-8 z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-black font-headline uppercase italic tracking-tighter flex items-center gap-2 text-white">
              <Compass className="h-6 w-6 text-primary animate-[spin_10s_linear_infinite]" /> The Saga Map
            </h2>
            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mt-1">
              Current Realm: <span className={cn("text-white", currentRegion.accent)}>{currentRegion.name}</span>
            </p>
          </div>
          <div className="hidden sm:block text-right">
             <p className="text-[10px] font-black uppercase text-muted-foreground tracking-tighter italic max-w-[200px]">"{currentRegion.description}"</p>
          </div>
        </div>

        <div className="relative overflow-x-auto pb-10 scrollbar-hide">
          <div className="min-w-[700px] flex items-center justify-between px-10 relative h-32">
            
            {/* Connection Line Background */}
            <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2" />
            
            {/* Progress Line */}
            <motion.div 
              className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-primary to-primary/40 -translate-y-1/2 origin-left z-10"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: (activeIndex / (regions.length - 1)) }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              style={{ width: '100%' }}
            />

            {regions.map((region, idx) => {
              const isUnlocked = currentLevel >= region.minLevel;
              const isPast = currentLevel > region.maxLevel;
              const isActive = idx === activeIndex;
              const Icon = region.icon;

              return (
                <div key={region.id} className="relative flex flex-col items-center">
                  <motion.div
                    initial={false}
                    animate={{
                      scale: isActive ? 1.2 : 1,
                    }}
                    className={cn(
                      "relative z-20 w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all duration-500",
                      isUnlocked 
                        ? "bg-black border-primary text-primary shadow-[0_0_15px_rgba(var(--primary),0.3)]" 
                        : "bg-neutral-900 border-neutral-700 text-neutral-500 shadow-none",
                      isActive && "border-white ring-4 ring-primary/30 ring-offset-4 ring-offset-black scale-125 z-30"
                    )}
                  >
                    {isActive && (
                       <motion.div 
                        layoutId="glow"
                        className="absolute inset-0 rounded-full bg-primary/20 blur-xl animate-pulse" 
                       />
                    )}
                    <Icon className={cn("h-6 w-6", isActive && "animate-pulse")} />
                    
                    {isPast && (
                      <div className="absolute -top-1 -right-1 bg-green-500 rounded-full p-0.5 border border-black shadow-lg">
                        <Zap className="h-2 w-2 text-black fill-black" />
                      </div>
                    )}
                  </motion.div>

                  <div className="absolute top-16 left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
                    <p className={cn(
                      "text-[10px] font-black uppercase tracking-tighter transition-colors",
                      isUnlocked ? "text-white" : "text-neutral-600"
                    )}>
                      {region.name}
                    </p>
                    <p className="text-[8px] font-bold text-muted-foreground">LVL {region.minLevel}-{region.maxLevel === 999 ? '∞' : region.maxLevel}</p>
                  </div>

                  {isActive && (
                    <motion.div 
                      layoutId="avatar-marker"
                      className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white text-black text-[9px] font-black uppercase px-2 py-1 rounded-full shadow-2xl flex items-center gap-1"
                    >
                      <span className="w-1.5 h-1.5 bg-primary rounded-full animate-ping" />
                      Exploring
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
