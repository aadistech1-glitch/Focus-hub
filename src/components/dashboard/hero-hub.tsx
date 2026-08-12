
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sword, Wand2, Ghost, Book, Zap, Hammer, Star, Mountain, Shield, Info, HelpCircle } from 'lucide-react';
import type { HeroClass, Material, SkillNode } from '@/lib/types';
import { motion } from 'framer-motion';
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

interface HeroHubProps {
  heroClass: HeroClass;
  onSelectClass: (c: HeroClass) => void;
  materials: Material[];
  sagaPoints: number;
  skills: SkillNode[];
  onUnlockSkill: (id: string) => void;
}

const heatmapData = [
  { day: 'Mon', intensity: 30 },
  { day: 'Tue', intensity: 80 },
  { day: 'Wed', intensity: 45 },
  { day: 'Thu', intensity: 100 },
  { day: 'Fri', intensity: 60 },
  { day: 'Sat', intensity: 20 },
  { day: 'Sun', intensity: 50 },
];

function ClassAvatar({ heroClass }: { heroClass: HeroClass }) {
  return (
    <div className="relative w-32 h-32 mx-auto">
      <motion.div
        key={heroClass}
        initial={{ scale: 0.8, opacity: 0, rotateY: 180 }}
        animate={{ scale: 1, opacity: 1, rotateY: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="w-full h-full rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 border-2 border-primary/30 flex items-center justify-center overflow-hidden shadow-2xl"
      >
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        {heroClass === 'Warrior' && (
          <div className="relative">
            <Shield className="h-16 w-16 text-primary drop-shadow-[0_0_15px_rgba(var(--primary),0.5)]" />
            <motion.div animate={{ rotate: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}>
                <Sword className="h-8 w-8 text-white absolute -bottom-2 -right-2" />
            </motion.div>
          </div>
        )}
        {heroClass === 'Mage' && (
          <div className="relative">
            <Wand2 className="h-16 w-16 text-purple-500 drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]" />
            <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Infinity }}>
                <Zap className="h-8 w-8 text-yellow-400 absolute -top-2 -right-2" />
            </motion.div>
          </div>
        )}
        {heroClass === 'Rogue' && (
          <div className="relative">
            <Ghost className="h-16 w-16 text-zinc-400 drop-shadow-[0_0_15px_rgba(161,161,170,0.5)]" />
            <motion.div animate={{ x: [-2, 2, -2] }} transition={{ duration: 0.5, repeat: Infinity }}>
                <Zap className="h-6 w-6 text-emerald-400 absolute bottom-0 left-0" />
            </motion.div>
          </div>
        )}
      </motion.div>
      <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-primary px-3 py-0.5 rounded-full text-[10px] font-black uppercase italic text-primary-foreground shadow-lg border border-white/20">
        {heroClass}
      </div>
    </div>
  );
}

export default function HeroHub({ 
  heroClass, 
  onSelectClass, 
  sagaPoints, 
  skills, 
  onUnlockSkill,
}: HeroHubProps) {
  return (
    <Card className="border-2 border-primary/20 bg-card/60 backdrop-blur-xl overflow-hidden">
      <CardHeader className="bg-primary/5 border-b border-primary/10">
        <CardTitle className="text-xl font-black font-headline uppercase italic flex items-center gap-2">
          <Star className="text-yellow-500 animate-pulse" /> Hero Sanctuary
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <Tabs defaultValue="character" className="w-full">
          <TabsList className="grid grid-cols-4 w-full bg-transparent h-12 rounded-none border-b border-primary/10 px-2">
            <TabsTrigger value="character" className="data-[state=active]:bg-primary/10 rounded-none border-b-2 border-transparent data-[state=active]:border-primary transition-all">Character</TabsTrigger>
            <TabsTrigger value="talents" className="data-[state=active]:bg-primary/10 rounded-none border-b-2 border-transparent data-[state=active]:border-primary transition-all">Talents</TabsTrigger>
            <TabsTrigger value="peaks" className="data-[state=active]:bg-primary/10 rounded-none border-b-2 border-transparent data-[state=active]:border-primary transition-all">Peaks</TabsTrigger>
            <TabsTrigger value="lore" className="data-[state=active]:bg-primary/10 rounded-none border-b-2 border-transparent data-[state=active]:border-primary transition-all">Guide</TabsTrigger>
          </TabsList>

          <TabsContent value="character" className="p-6 m-0 space-y-6">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="shrink-0">
                <ClassAvatar heroClass={heroClass} />
              </div>
              <div className="flex-grow space-y-4">
                <div>
                  <h3 className="text-lg font-black uppercase italic tracking-tighter">The Three Paths</h3>
                  <p className="text-xs text-muted-foreground">Select a path to define your unique productivity mechanics.</p>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {(['Warrior', 'Mage', 'Rogue'] as HeroClass[]).map((c) => (
                    <Button
                      key={c}
                      variant={heroClass === c ? 'default' : 'outline'}
                      className="h-16 flex-col gap-1 uppercase font-black italic text-[10px] group relative overflow-hidden"
                      onClick={() => onSelectClass(c)}
                    >
                      {heroClass === c && <motion.div layoutId="active-bg" className="absolute inset-0 bg-primary/20 -z-10" />}
                      {c === 'Warrior' && <Sword className="h-4 w-4" />}
                      {c === 'Mage' && <Wand2 className="h-4 w-4" />}
                      {c === 'Rogue' && <Ghost className="h-4 w-4" />}
                      {c}
                    </Button>
                  ))}
                </div>
                <div className="p-4 bg-secondary/30 rounded-xl border border-primary/10 space-y-2">
                  {heroClass === 'Warrior' && (
                    <>
                      <div className="flex items-center gap-2 text-primary font-black uppercase italic text-[10px]">
                        <Sword className="h-3 w-3" /> Path of Valor
                      </div>
                      <p className="text-xs leading-relaxed italic">
                        <strong>Battle Hardened:</strong> You earn 20% more XP from all sources. Your focus sessions deal 2x damage to Boss health bars. Best for users with fewer but more difficult tasks.
                      </p>
                    </>
                  )}
                  {heroClass === 'Mage' && (
                    <>
                      <div className="flex items-center gap-2 text-purple-500 font-black uppercase italic text-[10px]">
                        <Wand2 className="h-3 w-3" /> Path of Insight
                      </div>
                      <p className="text-xs leading-relaxed italic">
                        <strong>Arcane Intelligence:</strong> Your Mana generates 30% faster while the focus timer is active. Use this to cast Chronos Freeze or Midas Transmute more frequently. Ideal for "Timer" power-users.
                      </p>
                    </>
                  )}
                  {heroClass === 'Rogue' && (
                    <>
                      <div className="flex items-center gap-2 text-emerald-500 font-black uppercase italic text-[10px]">
                        <Ghost className="h-3 w-3" /> Path of Fortune
                      </div>
                      <p className="text-xs leading-relaxed italic">
                        <strong>Lucky Streak:</strong> Quests grant 15% more gold. Loot boxes have a much higher chance of containing rare mana shards and materials. Perfect for users with many daily checklist items.
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="talents" className="p-6 m-0 space-y-4">
            <div className="flex justify-between items-center mb-2">
              <p className="text-xs font-black uppercase tracking-widest text-primary">Saga Points: {sagaPoints}</p>
              <Badge variant="outline" className="animate-pulse bg-primary/5 text-primary border-primary/20">UNLOCKED VIA LEVEL UP</Badge>
            </div>
            <ScrollArea className="h-64">
              <div className="grid grid-cols-1 gap-3 pr-4">
                {skills.map(skill => (
                  <Button
                    key={skill.id}
                    variant={skill.unlocked ? 'secondary' : 'outline'}
                    className="justify-start h-auto p-4 flex-col items-start gap-1 text-left border-2 transition-all hover:border-primary/50"
                    disabled={skill.unlocked || sagaPoints < skill.cost}
                    onClick={() => onUnlockSkill(skill.id)}
                  >
                    <div className="flex justify-between w-full font-black uppercase italic text-xs">
                      <span>{skill.name}</span>
                      <span className={skill.unlocked ? "text-primary" : "text-muted-foreground"}>
                        {skill.unlocked ? 'ACTIVE' : `${skill.cost} SP`}
                      </span>
                    </div>
                    <p className="text-[10px] opacity-70 leading-normal">{skill.description}</p>
                  </Button>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="peaks" className="p-6 m-0 space-y-4">
             <div className="p-6 bg-black/40 rounded-2xl border-2 border-primary/10 shadow-inner h-80 relative">
                <h4 className="text-[10px] font-black uppercase tracking-widest mb-6 flex items-center gap-2 text-primary">
                    <Mountain className="h-4 w-4 animate-bounce" /> Focus Mountain Range (Intensity Peaks)
                </h4>
                <div className="h-56 w-full">
                  <ChartContainer config={{}} className="h-full w-full">
                      <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={heatmapData}>
                              <defs>
                                  <linearGradient id="mountainGradient" x1="0" y1="0" x2="0" y2="1">
                                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.4}/>
                                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                                  </linearGradient>
                              </defs>
                              <Area 
                                type="monotone" 
                                dataKey="intensity" 
                                stroke="hsl(var(--primary))" 
                                strokeWidth={3}
                                fillOpacity={1} 
                                fill="url(#mountainGradient)" 
                                animationDuration={2000}
                              />
                              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold', fill: 'hsl(var(--muted-foreground))' }} dy={10} />
                              <YAxis hide domain={[0, 110]} />
                              <Tooltip content={<ChartTooltipContent />} cursor={{ stroke: 'hsl(var(--primary))', strokeWidth: 1, strokeDasharray: '5 5' }} />
                          </AreaChart>
                      </ResponsiveContainer>
                  </ChartContainer>
                </div>
                <div className="absolute bottom-4 left-0 w-full flex justify-center">
                   <p className="text-[9px] text-muted-foreground uppercase font-black tracking-widest bg-black/50 px-3 py-1 rounded-full border border-white/5">Visualizing weekly concentration altitude</p>
                </div>
             </div>
          </TabsContent>

          <TabsContent value="lore" className="p-6 m-0 space-y-4">
             <ScrollArea className="h-80 pr-4">
                <div className="space-y-4">
                   <div className="p-4 bg-primary/5 rounded-lg border-l-4 border-primary shadow-sm">
                      <h4 className="font-black italic uppercase text-xs mb-2 text-primary flex items-center gap-2">
                        <Zap className="h-3 w-3" /> How to Earn Mana
                      </h4>
                      <p className="text-[10px] leading-relaxed text-muted-foreground">
                        Mana is the lifeblood of the Spellweaver. It is gathered through the act of <strong>Focus</strong>. 
                        Every minute spent while the <strong>Focus Timer</strong> is active generates mana. 
                        Mages generate mana 30% faster than other classes. Complete a focus session to gain a large burst of energy.
                      </p>
                   </div>
                   <div className="p-4 bg-yellow-500/5 rounded-lg border-l-4 border-yellow-500 shadow-sm">
                      <h4 className="font-black italic uppercase text-xs mb-2 text-yellow-500 flex items-center gap-2">
                        <HelpCircle className="h-3 w-3" /> The Progression Loop
                      </h4>
                      <p className="text-[10px] leading-relaxed text-muted-foreground">
                        1. <strong>Quests:</strong> Log tasks to earn XP and Gold. <br/>
                        2. <strong>Level Up:</strong> Reach XP thresholds to earn <strong>Saga Points</strong> for the Talent Tree.<br/>
                        3. <strong>Spells:</strong> Use Mana at the Altar to manipulate time or boost rewards.<br/>
                        4. <strong>Shop:</strong> Use Gold to buy Artifacts that provide permanent or timed buffs.
                      </p>
                   </div>
                   <div className="p-4 bg-muted/20 rounded-lg border-l-4 border-muted shadow-sm">
                      <h4 className="font-black italic uppercase text-xs mb-2 text-muted-foreground">The Legend of the Focus Totem</h4>
                      <p className="text-[10px] leading-relaxed text-muted-foreground opacity-60 italic">
                        "It is written that the Totem grows stronger with every focused second. A hero who reaches the Zenith will see the Totem transform into pure light, banishing the Fog of Distraction forever."
                      </p>
                   </div>
                </div>
             </ScrollArea>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
