'use client';

import { useState, useRef, useMemo, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Edit, Sparkles, Map, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Accessory, PetId } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

type PetStatus = 'idle' | 'focusing' | 'celebrating' | 'sad' | 'adventuring' | 'relaxing';

interface PetSVGProps {
    status: PetStatus;
    eyeOffset: { x: number, y: number };
    wasClicked: boolean;
    accessories: string[];
}

export const petDetails: Record<PetId, { name: string; description: string; svg: React.FC<PetSVGProps> }> = {
    'focus-blob': {
        name: 'Focus Blob',
        description: 'A curious little blob. It seems to thrive on your productivity.',
        svg: ({ status, eyeOffset, wasClicked, accessories }) => (
            <>
                <motion.path 
                    d="M50 98 C 20 98, 10 75, 20 50 C 30 25, 40 20, 50 25 C 60 20, 70 25, 80 50 C 90 75, 80 98, 50 98 Z" 
                    fill="#4ade80" 
                    stroke="#15803d" 
                    strokeWidth="2"
                    animate={{
                        scaleY: wasClicked ? [1, 0.9, 1.05, 1] : 1,
                        scaleX: wasClicked ? [1, 1.1, 0.95, 1] : 1,
                    }}
                    transition={{ duration: 0.5 }}
                />
                <circle cx={38 + eyeOffset.x * 2} cy={55 + eyeOffset.y * 2} r="5" fill="black" />
                <circle cx={62 + eyeOffset.x * 2} cy={55 + eyeOffset.y * 2} r="5" fill="black" />
                <motion.path 
                    stroke="white" 
                    strokeWidth="4" 
                    fill="none" 
                    strokeLinecap="round"
                    initial={{ d: "M45,75 Q50,75 55,75" }}
                    animate={{ 
                        d: status === 'celebrating' ? "M45,75 Q50,85 55,75" : 
                           status === 'relaxing' ? "M42,75 C 45 80, 55 80, 58 75" :
                           status === 'sad' ? "M45,75 Q50,65 55,75" :
                           "M45,75 Q50,75 55,75"
                    }}
                    transition={{duration: 0.2, delay: wasClicked ? 0 : 0.2}}
                />
                {accessories.includes('scarf') && <path d="M30 80 C 40 90, 60 90, 70 80 L 75 90 L 25 90 Z" fill="#dc2626" />}
            </>
        ),
    },
    'cogni-cat': {
        name: 'CogniCat',
        description: "A wise and powerful feline friend that appears when you reach level 3.",
        svg: ({ accessories, eyeOffset, status }) => (
          <>
            <path d="M50,95 C30,95 20,80 20,60 C20,40 35,25 50,25 C65,25 80,40 80,60 C80,80 70,95 50,95 Z" fill="#8b5cf6" stroke="#5b21b6" strokeWidth="2"/>
            <path d="M25 35 Q 15 15, 35 30" fill="#8b5cf6" stroke="#5b21b6" strokeWidth="2"/>
            <path d="M75 35 Q 85 15, 65 30" fill="#8b5cf6" stroke="#5b21b6" strokeWidth="2"/>
            <path d="M30 33 Q 25 25, 35 30" fill="#c4b5fd" />
            <path d="M70 33 Q 75 25, 65 30" fill="#c4b5fd" />
            <circle cx="40" cy="58" r="9" fill="white" />
            <circle cx={40 + eyeOffset.x * 2.5} cy={58 + eyeOffset.y * 2.5} r="4" fill="black" />
            <circle cx="60" cy="58" r="9" fill="white" />
            <circle cx={60 + eyeOffset.x * 2.5} cy={60 + eyeOffset.y * 2.5} r="4" fill="black" />
            <motion.path 
                d="M47,75 C 48,78 52,78 53,75" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round"
                animate={{
                    d: status === 'relaxing' ? "M45,72 C 48 78, 52 78, 55 72" : 
                       status === 'sad' ? "M45,78 C 48 72, 52 72, 55 78" :
                       "M47,75 C 48,78 52,78 53,75"
                }}
            />
            {accessories.includes('top-hat') && <g transform="translate(0, -5)"><rect x="30" y="15" width="40" height="20" fill="#333" rx="2"/><rect x="25" y="32" width="50" height="5" fill="#333" rx="2"/></g>}
            {accessories.includes('monocle') && <g><circle cx="40" cy="58" r="11" fill="none" stroke="#a16207" strokeWidth="2" /><path d="M29,58 Q20,48 15,50" stroke="#a16207" strokeWidth="1.5" fill="none" /></g>}
          </>
        ),
    },
    'scholar-owl': {
        name: 'Scholar Owl',
        description: "Wise and watchful, this owl unlocks at level 5, representing your growing knowledge.",
        svg: ({ accessories, eyeOffset, status }) => (
          <>
            <path d="M50 95 C 25 95, 15 80, 15 55 C 15 30, 30 15, 50 15 C 70 15, 85 30, 85 55 C 85 80, 75 95, 50 95Z" fill="#A38A75" stroke="#5f4a3a" strokeWidth="2"/>
            <path d="M50 60 C 40 60, 30 70, 30 80 C 30 90, 40 95, 50 95 C 60 95, 70 90, 70 80 C 70 70, 60 60, 50 60Z" fill="#CBBBAA"/>
            <path d="M25 25 Q 35 10, 45 25" fill="#A38A75" stroke="#5f4a3a" strokeWidth="2" /><path d="M75 25 Q 65 10, 55 25" fill="#A38A75" stroke="#5f4a3a" strokeWidth="2" />
            <circle cx="38" cy="50" r="12" fill="white" />
            <circle cx={38 + eyeOffset.x * 2.5} cy={50 + eyeOffset.y * 2.5} r="6" fill="black" />
            <circle cx="62" cy="50" r="12" fill="white" />
            <circle cx={62 + eyeOffset.x * 2.5} cy={50 + eyeOffset.y * 2.5} r="6" fill="black" />
            <motion.path 
                d="M48 60 L 52 60 L 50 68 Z" fill="#fb923c"
                animate={{
                    y: status === 'relaxing' ? [0, 1, 0] : 0
                }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
            {accessories.includes('top-hat') && <g transform="translate(0, -12) scale(0.9)"><rect x="30" y="15" width="40" height="20" fill="#333" rx="2"/><rect x="25" y="32" width="50" height="5" fill="#333" rx="2"/></g>}
            {accessories.includes('glasses') && <g transform="translate(0, -2)"><rect x="25" y="45" width="26" height="12" rx="4" fill="none" stroke="black" strokeWidth="2"/><rect x="50" y="45" width="26" height="12" rx="4" fill="none" stroke="black" strokeWidth="2"/><path d="M51 51 L 49 51" stroke="black" strokeWidth="2" /></g>}
          </>
        ),
    },
    'zenith-dragon': {
        name: 'Zenith Dragon',
        description: "A legendary creature of immense focus, unlocked at level 10!",
        svg: ({ status }) => (
          <>
            <path d="M50 90 C 20 90, 20 60, 30 40 C 40 20, 60 20, 70 40 C 80 60, 80 90, 50 90 Z" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2"/>
            <path d="M45 22 Q 40 10, 35 20" fill="#f87171" stroke="#991b1b" strokeWidth="1.5"/><path d="M55 22 Q 60 10, 65 20" fill="#f87171" stroke="#991b1b" strokeWidth="1.5"/>
            <path d="M20 60 C 5 40, 20 30, 30 40 Z" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2"/><path d="M80 60 C 95 40, 80 30, 70 40 Z" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2"/>
            <path d="M45 50 L 40 45 L 45 40 Z" fill={status === 'sad' ? '#888' : '#fee2e2'} /><path d="M55 50 L 60 45 L 55 40 Z" fill={status === 'sad' ? '#888' : '#fee2e2'} />
            <path d="M45,65 Q50,70 55,65" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" />
            {status === 'focusing' && <circle cx="50" cy="15" r="4" fill="#fee2e2"><animate attributeName="r" values="2;4;2" dur="2s" repeatCount="indefinite" /></circle>}
          </>
        ),
    },
    'pixel-pup': {
        name: 'Pixel Pup',
        description: 'A loyal digital doggo who loves data and completing quests.',
        svg: ({ eyeOffset }) => (
            <g transform="translate(5, 10) scale(1.1)">
                <rect x="20" y="40" width="50" height="40" fill="#a16207" rx="5" />
                <rect x="15" y="75" width="10" height="10" fill="#854d0e" />
                <rect x="65" y="75" width="10" height="10" fill="#854d0e" />
                <rect x="40" y="30" width="30" height="20" fill="#a16207" />
                <rect x={38 + eyeOffset.x} y="45" width="5" height="5" fill="black" />
                <rect x={57 + eyeOffset.x} y="45" width="5" height="5" fill="black" />
                <rect x="10" y="45" width="10" height="20" fill="#a16207" />
                <rect x="70" y="45" width="10" height="10" fill="#854d0e" />
                <rect x="45" y="60" width="10" height="5" fill="black" />
            </g>
        ),
    },
    'data-frog': {
        name: 'Data Frog',
        description: 'This amphibious analyst finds bugs in your schedule.',
        svg: ({ eyeOffset }) => (
            <g transform="translate(0, 10)">
                <path d="M50 90 C 20 90, 25 70, 20 50 C 15 30, 30 25, 50 25 C 70 25, 85 30, 80 50 C 75 70, 80 90, 50 90 Z" fill="#22c55e" />
                <circle cx="35" cy="40" r="10" fill="#f0fdf4" />
                <circle cx="65" cy="40" r="10" fill="#f0fdf4" />
                <circle cx={35 + eyeOffset.x} cy={40 + eyeOffset.y} r="5" fill="black" />
                <circle cx={65 + eyeOffset.x} cy={40 + eyeOffset.y} r="5" fill="black" />
                <path d="M35 70 Q 50 80, 65 70" stroke="#14532d" strokeWidth="3" fill="none" />
            </g>
        ),
    }
};

interface PetCompanionProps {
  status: PetStatus;
  accessories: string[];
  name: string;
  onSetName: (petId: PetId, name: string) => void;
  ownedPets: PetId[];
  activePetIndex: number;
  onSwitchPet: (index: number) => void;
  petId: PetId;
}

function StatusEffects({ status }: { status: PetStatus }) {
    if (status === 'celebrating') {
        return (
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(12)].map((_, i) => {
                    const angle = (i / 12) * 360;
                    return (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: [0, 1, 0], scale: [0, 1.2, 0] }}
                            style={{
                                transform: `translate(calc(-50% + ${Math.cos(angle * Math.PI / 180) * 80}px), calc(-50% + ${Math.sin(angle * Math.PI / 180) * 80}px))`
                            }}
                            transition={{ duration: 0.8, delay: i * 0.06 }}
                            className="absolute top-1/2 left-1/2"
                        >
                            <Sparkles className="h-6 w-6 text-yellow-400" />
                        </motion.div>
                    );
                })}
            </div>
        );
    }
     if (status === 'focusing' || status === 'relaxing') {
        return (
            <motion.div 
                className="absolute top-0 right-0 p-2 text-xs font-bold text-muted-foreground"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: [0, 1, 0], y: [5, 0, 5] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
                {status === 'focusing' ? 'Zzz...' : '♪♪♪'}
            </motion.div>
        );
    }
    if (status === 'adventuring') {
        return (
             <div className="absolute inset-0 flex items-center justify-center bg-black/10 backdrop-blur-[2px] rounded-lg border-2 border-dashed border-primary/20">
                <motion.div initial={{scale:0.8, opacity:0}} animate={{scale:1, opacity:1}} className="text-center p-4">
                    <Map className="h-16 w-16 text-primary mx-auto animate-pulse mb-2" />
                    <p className="font-black uppercase italic text-[10px] text-primary tracking-widest">Exploring the Wilds...</p>
                    <p className="text-[9px] text-muted-foreground font-bold mt-1">They will return with gold.</p>
                </motion.div>
             </div>
        );
    }
     if (status === 'sad') {
        return (
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(3)].map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 80, opacity: [0, 1, 1, 0] }}
                        transition={{ duration: 1.5 + Math.random(), repeat: Infinity, delay: i * 0.5 }}
                        className="absolute"
                        style={{ left: `${20 + i * 25}%`}}
                    >
                        <svg width="8" height="12" viewBox="0 0 12 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6 18C12 11 12 9 6 0C0 9 0 11 6 18Z" fill="#38bdf8"/>
                        </svg>
                    </motion.div>
                ))}
            </div>
        );
    }
    return null;
}


export default function PetCompanion({ status, accessories, name, onSetName, ownedPets, activePetIndex, onSwitchPet, petId }: PetCompanionProps) {
  const activePetId = ownedPets[activePetIndex];
  const pet = petDetails[activePetId] || petDetails['focus-blob'];
  
  const cardRef = useRef<HTMLDivElement>(null);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [wasClicked, setWasClicked] = useState(false);
  const [isEditingName, setIsEditingName] = useState(false);
  const [draftName, setDraftName] = useState(name);
  const [clickAnimation, setClickAnimation] = useState('hop');

  const handleNameSave = () => {
    if (draftName.trim()) {
      onSetName(petId, draftName.trim());
    }
    setIsEditingName(false);
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || status === 'adventuring') return;
    const rect = cardRef.current.getBoundingClientRect();
    const svgBoxSize = 160;
    const x = event.clientX - rect.left - (rect.width - svgBoxSize) / 2;
    const y = event.clientY - rect.top - 24;
    
    const centerX = svgBoxSize / 2;
    const centerY = svgBoxSize / 2;

    const dx = Math.max(-1, Math.min(1, (x - centerX) / (centerX * 0.75)));
    const dy = Math.max(-1, Math.min(1, (y - centerY) / (centerY * 0.75)));
    
    const maxOffset = 2.5;
    setEyeOffset({ x: dx * maxOffset, y: dy * maxOffset });
  };

  const handleMouseLeave = () => {
    setEyeOffset({ x: 0, y: 0 });
  };

  const handleClick = () => {
    if (status === 'sad' || status === 'adventuring') return;
    const animations = ['wiggle', 'hop', 'squash', 'spin'];
    setClickAnimation(animations[Math.floor(Math.random() * animations.length)]);
    setWasClicked(true);
    setTimeout(() => setWasClicked(false), 500);
  };

  const handleSwitch = (direction: 'next' | 'prev') => {
    const newIndex = direction === 'next' 
      ? (activePetIndex + 1) % ownedPets.length 
      : (activePetIndex - 1 + ownedPets.length) % ownedPets.length;
    onSwitchPet(newIndex);
  };

  const getAnimation = () => {
    if (wasClicked) {
        if (clickAnimation === 'wiggle') return { rotate: [0, 10, -10, 5, -5, 0], transition: { duration: 0.5, ease: 'easeInOut' } };
        if (clickAnimation === 'squash') return { scaleY: [1, 0.8, 1], scaleX: [1, 1.2, 1], transition: { duration: 0.4 } };
        if (clickAnimation === 'spin') return { rotate: [0, 360], scale: [1, 0.8, 1], transition: { duration: 0.5 }};
        return { y: [0, -10, 0], transition: { duration: 0.4, ease: 'easeOut' } };
    }
    switch(status) {
      case 'celebrating': return { y: [0, -15, 0, -8, 0], scale: [1, 1.1, 1, 1.05, 1], rotate: [0, 5, -5, 0], transition: { duration: 0.8, ease: 'easeOut', repeat: Infinity, repeatDelay: 1 } };
      case 'focusing': return { scale: [1, 1.01, 1], y: [0, -2, 0], transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' } };
      case 'relaxing': return { scale: [1, 1.02, 1], rotate: [0, -2, 2, 0], transition: { duration: 5, repeat: Infinity, ease: 'easeInOut' } };
      case 'sad': return { y: [0, 2, 0], x: [0, -1, 1, 0], rotate: [0, 1, -1, 0], filter: 'grayscale(50%)', transition: { duration: 1.5, ease: 'easeInOut', repeat: Infinity } }
      case 'adventuring': return { opacity: 0, scale: 0.5, transition: { duration: 0.5 } }
      case 'idle': default: return { scale: [1, 1.02, 1], y: [0, -5, 0], transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' } };
    }
  };
  
  useEffect(() => {
    setDraftName(name);
  }, [name]);

  return (
    <Card className="overflow-hidden border-2 border-primary/10">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 bg-muted/5 border-b">
        <CardTitle className="text-[10px] font-black uppercase italic tracking-widest">Saga Companion</CardTitle>
        <Heart className="h-4 w-4 text-primary" />
      </CardHeader>
      <CardContent 
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="flex flex-col items-center text-center relative pt-8 pb-6"
      >
        <div className="w-full flex items-center justify-between absolute top-1/2 -translate-y-1/2 px-2 z-10 pointer-events-none">
            <Button variant="ghost" size="icon" className="pointer-events-auto h-8 w-8" onClick={(e) => { e.stopPropagation(); handleSwitch('prev'); }} disabled={ownedPets.length <= 1 || status === 'adventuring'}>
                <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="pointer-events-auto h-8 w-8" onClick={(e) => { e.stopPropagation(); handleSwitch('next'); }} disabled={ownedPets.length <= 1 || status === 'adventuring'}>
                <ChevronRight className="h-4 w-4" />
            </Button>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={activePetId}
            initial={{ opacity: 0, x: 50, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1, transition: { duration: 0.4, ease: [0.25, 1, 0.5, 1] } }}
            exit={{ opacity: 0, x: -50, scale: 0.8, transition: { duration: 0.4, ease: [0.25, 1, 0.5, 1] } }}
            className="w-40 h-40 relative"
          >
            <motion.div
              animate={getAnimation()}
              drag={status !== 'adventuring'}
              dragConstraints={cardRef}
              dragElastic={0.2}
              whileTap={{ scale: 0.95 }}
              whileDrag={{ scale: 1.1, rotate: 2.5 }}
              onTap={handleClick}
              className={cn("w-full h-full", status !== 'adventuring' ? "cursor-grab active:cursor-grabbing" : "pointer-events-none")}
            >
              <div className="relative w-full h-full">
                <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0">
                    {pet.svg({ status, eyeOffset, wasClicked, accessories })}
                </svg>
              </div>
              <AnimatePresence>
                  {wasClicked && (
                      <motion.div
                          key="heart"
                          initial={{ y: 0, opacity: 1, scale: 0.5 }}
                          animate={{ y: -40, opacity: 0, scale: 1 }}
                          exit={{ opacity: 0, scale: 0 }}
                          transition={{ duration: 0.5, ease: 'easeOut' }}
                          className="absolute top-1/4 left-1/2 -translate-x-1/2 pointer-events-none"
                      >
                          <Heart className="h-8 w-8 text-red-500 fill-red-500" />
                      </motion.div>
                  )}
              </AnimatePresence>
            </motion.div>
            <StatusEffects status={status} />
          </motion.div>
        </AnimatePresence>
        
        {isEditingName ? (
            <div className="flex items-center gap-2 mt-4 w-full px-4">
                <Input 
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleNameSave()}
                    className="h-8 text-xs font-bold" autoFocus
                />
                <Button size="sm" onClick={handleNameSave} className="h-8 px-3 text-[10px] font-black uppercase">Save</Button>
            </div>
        ) : (
            <div className="flex flex-col items-center text-center mt-4 group">
                <div className="flex items-center gap-2">
                    <p className="text-lg font-black uppercase italic font-headline text-primary tracking-tighter">{name}</p>
                    <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity" onClick={(e) => { e.stopPropagation(); setIsEditingName(true); }}>
                        <Edit className="h-3 w-3" />
                    </Button>
                </div>
                <p className="text-[9px] font-black uppercase text-muted-foreground tracking-widest">{pet.name} • Stage {Math.floor(activePetIndex/1) + 1}</p>
            </div>
        )}

        <p className="text-[10px] text-muted-foreground mt-2 text-center max-w-[200px] leading-relaxed font-medium italic opacity-70">
          "{pet.description}"
        </p>
      </CardContent>
    </Card>
  );
}
