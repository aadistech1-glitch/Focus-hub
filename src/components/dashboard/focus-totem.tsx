
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Zap, Shield, Flame } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FocusTotemProps {
  isActive: boolean;
  level: number;
  isFrozen?: boolean;
  isSurging?: boolean;
}

export default function FocusTotem({ isActive, level, isFrozen, isSurging }: FocusTotemProps) {
  // Totem evolves every 5 levels
  const stage = Math.min(4, Math.floor(level / 5) + 1);

  return (
    <div className="relative w-40 h-40 flex items-center justify-center">
      <AnimatePresence>
        {isActive && (
          <>
            {/* Background Glow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ 
                opacity: [0.3, 0.6, 0.3], 
                scale: [1, 1.3, 1],
                rotate: [0, 90, 180, 270, 360]
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className={cn(
                "absolute inset-0 rounded-full blur-3xl",
                isFrozen ? "bg-blue-500" : isSurging ? "bg-purple-500" : "bg-primary"
              )}
            />

            {/* Orbiting Runes */}
            {[...Array(stage + 2)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 rounded-full bg-white shadow-[0_0_15px_white]"
                animate={{
                  rotate: 360,
                  x: Math.cos((i * (360 / (stage + 2))) * (Math.PI / 180)) * 60,
                  y: Math.sin((i * (360 / (stage + 2))) * (Math.PI / 180)) * 60,
                }}
                transition={{ duration: 3 + i, repeat: Infinity, ease: "linear" }}
              />
            ))}
          </>
        )}
      </AnimatePresence>

      {/* Main Totem Body */}
      <motion.div
        animate={{
          y: isActive ? [0, -15, 0] : 0,
          scale: isActive ? [1, 1.1, 1] : 1,
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10"
      >
        <div className={cn(
          "p-8 rounded-3xl border-4 transition-all duration-500 backdrop-blur-xl",
          isActive 
            ? "bg-primary/30 border-primary shadow-[0_0_60px_rgba(var(--primary),0.6)]" 
            : "bg-muted/10 border-muted/20 opacity-50 grayscale"
        )}>
          {stage === 1 && <Flame size={64} className={cn(isActive && "text-orange-500 animate-pulse")} />}
          {stage === 2 && <Zap size={64} className={cn(isActive && "text-yellow-400 animate-bounce")} />}
          {stage === 3 && <Shield size={64} className={cn(isActive && "text-blue-400 drop-shadow-[0_0_10px_white]")} />}
          {stage >= 4 && <Sparkles size={64} className={cn(isActive && "text-purple-400 animate-[spin_10s_linear_infinite]")} />}
        </div>

        {/* Level Indicator Badge */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-black/80 text-[10px] font-black uppercase px-3 py-1 rounded-full border-2 border-white/20 whitespace-nowrap text-white shadow-2xl">
          Evolved Totem LVL {stage}
        </div>
      </motion.div>
    </div>
  );
}
