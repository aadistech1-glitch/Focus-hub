
'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useToast } from '@/hooks/use-toast';
import type { Task, HeroClass, UISkin, Material, SkillNode, JournalEntry, Adventure, AdventureOption, PowerUp, Stats, ActivePowerUp } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';
import { isToday, parseISO, format } from 'date-fns';
import confetti from 'canvas-confetti';
import { cn } from '@/lib/utils';

import Header from '@/components/dashboard/header';
import StatsCard from '@/components/dashboard/stats-card';
import PomodoroTimer from '@/components/dashboard/pomodoro-timer';
import TaskList from '@/components/dashboard/task-list';
import WorldMap from '@/components/dashboard/world-map';
import CurrentWorldHero from '@/components/dashboard/current-world-hero';
import MusicPlayer from './music-player';
import ShopTriggerCard from './shop-trigger-card';
import PowerUpShop from './power-up-shop';
import HeroHub from './hero-hub';
import PetCompanion from './pet-companion';
import CompanionAdventures from './companion-adventures';
import ProductivityCalendar from './productivity-calendar';
import Journaling from './journaling';
import DailyGoals from './daily-goals';
import FocusTipCard from './focus-tip-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';

import { Star, Zap, Trophy, Gift, Heart, Settings, User, Coins } from 'lucide-react';

const levelUpThreshold = (level: number) => level * 100;

const INITIAL_SKILLS: SkillNode[] = [
  { id: 'luck-1', name: 'Looter\'s Luck', description: '+10% Coin find rate', cost: 1, unlocked: false, dependencies: [] },
  { id: 'focus-1', name: 'Mana Flow', description: '-15% Mana cost for spells', cost: 1, unlocked: false, dependencies: [] },
  { id: 'xp-1', name: 'Sage Wisdom', description: '+15% XP from all sources', cost: 2, unlocked: false, dependencies: ['luck-1'] },
  { id: 'combat-1', name: 'Blade Mastery', description: 'Hero class perks are 2x more effective', cost: 3, unlocked: false, dependencies: ['xp-1'] },
];

const ADVENTURE_OPTIONS: AdventureOption[] = [
    { id: 'forest', name: 'Forest Foraging', duration: 15, minReward: 10, maxReward: 30, description: 'Quick scouting for mana shards.' },
    { id: 'mine', name: 'Ancient Mines', duration: 45, minReward: 40, maxReward: 100, description: 'Deep excavation for rare ores.' },
    { id: 'ruins', name: 'Forgotten Ruins', duration: 90, minReward: 100, maxReward: 250, description: 'Dangerous search for legendary artifacts.' },
];

export default function Dashboard() {
  const { toast } = useToast();

  const [mounted, setMounted] = useState(false);
  const [greeting, setGreeting] = useState('');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [stats, setStats] = useState<Stats>({
    userName: 'Hero',
    points: 0,
    level: 1,
    streak: 0,
    mana: 100,
    maxMana: 100,
    coins: 100,
    heroClass: 'Warrior',
    skin: 'default',
    sagaPoints: 0,
    activeTitle: 'The Novice',
    focusGoal: 120,
    focusTimeToday: 0,
    activePowerUps: [],
    prestigeLevel: 0,
    specialization: 'none',
  });

  const [tasks, setTasks] = useState<Task[]>([]);
  const [materials] = useState<Material[]>([
    { id: 'shards', name: 'Mana Shards', count: 0, icon: 'Zap' },
    { id: 'stone', name: 'Ancient Stone', count: 0, icon: 'Shield' }
  ]);
  const [skills, setSkills] = useState<SkillNode[]>(INITIAL_SKILLS);
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [levelUpOverlay, setLevelUpOverlay] = useState<number | null>(null);
  const [lootBoxReward, setLootBoxReward] = useState<{ type: 'coins' | 'xp' | 'item' | 'material'; amount: number } | null>(null);
  const [adventure, setAdventure] = useState<Adventure>({ active: false });
  const [isTimerActive, setIsTimerActive] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedStats = localStorage.getItem('eduFocusStats');
    if (savedStats) setStats(prev => ({ ...prev, ...JSON.parse(savedStats) }));
    const savedTasks = localStorage.getItem('eduFocusTasks');
    if (savedTasks) setTasks(JSON.parse(savedTasks));
    const savedSkills = localStorage.getItem('eduFocusSkills');
    if (savedSkills) setSkills(JSON.parse(savedSkills));
    const savedJournal = localStorage.getItem('eduFocusJournal');
    if (savedJournal) setJournalEntries(JSON.parse(savedJournal));

    const now = new Date();
    setSelectedDate(now);
    const hour = now.getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 18) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
  }, []);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem('eduFocusStats', JSON.stringify(stats));
    localStorage.setItem('eduFocusTasks', JSON.stringify(tasks));
    localStorage.setItem('eduFocusSkills', JSON.stringify(skills));
    localStorage.setItem('eduFocusJournal', JSON.stringify(journalEntries));
  }, [stats, tasks, skills, journalEntries, mounted]);

  const addPoints = useCallback((amount: number, coinDelta: number = 0, manaDelta: number = 10) => {
    setStats(prev => {
      // Check for active double XP powerup
      const hasDoubleXP = prev.activePowerUps.some(p => p.id === 'double-xp' && new Date(p.expiresAt) > new Date());
      const multiplier = hasDoubleXP ? 2 : 1;
      const xpGained = amount * multiplier;

      let points = prev.points + xpGained;
      let level = prev.level;
      let sagaPoints = prev.sagaPoints;
      
      while (points >= levelUpThreshold(level)) {
        points -= levelUpThreshold(level);
        level += 1;
        sagaPoints += 1;
        setLevelUpOverlay(level);
        confetti({ particleCount: 200, spread: 70, origin: { y: 0.6 } });
      }

      return {
        ...prev,
        points,
        level,
        sagaPoints,
        coins: prev.coins + coinDelta,
        mana: Math.min(prev.maxMana, prev.mana + manaDelta)
      };
    });
  }, []);

  const handleAddTask = (text: string, category: string, isHardMode: boolean, isRecurring: boolean, recurrence: 'daily' | 'weekly' | undefined, isBoss: boolean) => {
    const newTask: Task = {
      id: Date.now().toString(),
      text,
      completed: false,
      category,
      isHardMode,
      isRecurring,
      recurrence,
      isBoss,
      rarity: Math.random() > 0.8 ? 'Rare' : 'Common',
      subTasks: isBoss ? [] : []
    };
    setTasks(prev => [...prev, newTask]);
    toast({ title: 'New Quest Logged' });
  };

  const handleToggleTask = (id: string) => {
    setTasks(prev => {
      const next = prev.map(t => t.id === id ? { ...t, completed: !t.completed, completedAt: new Date().toISOString() } : t);
      const task = next.find(t => t.id === id);
      if (task?.completed) {
        const coinReward = stats.heroClass === 'Rogue' ? 15 : 10;
        const xpReward = stats.heroClass === 'Warrior' ? 60 : 50;
        addPoints(xpReward, coinReward, 15);
        
        confetti({ particleCount: 40, spread: 60, origin: { y: 0.8 }, colors: ['#9333ea', '#3b82f6', '#10b981'] });

        if (Math.random() > 0.7) {
           const types: ('coins' | 'xp' | 'material')[] = ['coins', 'xp', 'material'];
           const type = types[Math.floor(Math.random() * types.length)];
           const amount = Math.floor(Math.random() * 20) + 10;
           setLootBoxReward({ type, amount });
           if (type === 'coins') setStats(s => ({ ...s, coins: s.coins + amount }));
        }
      }
      return next;
    });
  };

  const handleAddSubTask = useCallback((bossId: string, subTaskText: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === bossId) {
        const newSubTask = { id: Date.now().toString(), text: subTaskText, completed: false };
        return { ...t, subTasks: [...(t.subTasks || []), newSubTask] };
      }
      return t;
    }));
    toast({ title: 'Reinforcements Deployed', description: 'New sub-task added to Boss Quest.' });
  }, [toast]);

  const handleToggleSubTask = useCallback((bossId: string, subId: string) => {
    setTasks(prev => {
      const next = prev.map(t => {
        if (t.id === bossId) {
          const newSubTasks = t.subTasks?.map(st => st.id === subId ? { ...st, completed: !st.completed } : st);
          return { ...t, subTasks: newSubTasks };
        }
        return t;
      });
      
      const task = next.find(t => t.id === bossId);
      const subTask = task?.subTasks?.find(st => st.id === subId);
      
      if (subTask?.completed) {
          addPoints(15, 5, 5);
          
          if (task?.subTasks?.every(st => st.completed) && !task.completed) {
              confetti({ 
                  particleCount: 200, 
                  spread: 100, 
                  origin: { y: 0.5 }, 
                  colors: ['#a855f7', '#ec4899', '#f59e0b', '#3b82f6'],
                  scalar: 1.2
              });
              addPoints(200, 50, 50);
              toast({ 
                  title: 'BOSS DEFEATED!', 
                  description: `Legendary victory! You have conquered "${task.text}".`,
                  variant: 'default'
              });
              return next.map(t => t.id === bossId ? { ...t, completed: true, completedAt: new Date().toISOString() } : t);
          }
      }
      
      return next;
    });
  }, [addPoints, toast]);

  const handleUseSpell = (cost: number, name: string, effect: string) => {
    if (stats.mana >= cost) {
      setStats(s => ({ ...s, mana: s.mana - cost }));
      
      if (effect === 'transmute') {
        const goldGained = Math.floor(cost * 1.5);
        setStats(s => ({ ...s, coins: s.coins + goldGained }));
        toast({ title: `Transmuted ${cost} Mana into ${goldGained} Gold!` });
      } else if (effect === 'oracle') {
        const bossTask = tasks.find(t => t.isBoss && !t.completed && t.subTasks?.some(st => !st.completed));
        if (bossTask) {
          const pendingSubTask = bossTask.subTasks?.find(st => !st.completed);
          if (pendingSubTask) {
              handleToggleSubTask(bossTask.id, pendingSubTask.id);
          }
        } else {
          toast({ title: 'Oracle Sight found no Boss tasks to assist with.' });
        }
      } else {
        toast({ title: `Cast ${name}!` });
      }
      return true;
    }
    toast({ title: 'Not enough Mana!', variant: 'destructive' });
    return false;
  };

  const handleBuyPowerUp = (powerUp: PowerUp) => {
    if (stats.coins >= powerUp.cost) {
      setStats(prev => {
        const newStats = { ...prev, coins: prev.coins - powerUp.cost };
        
        if (powerUp.type === 'instant') {
          if (powerUp.id === 'xp-boost') {
            addPoints(powerUp.value || 50);
          } else if (powerUp.id === 'mana-potion') {
            newStats.mana = Math.min(newStats.maxMana, newStats.mana + (powerUp.value || 100));
          } else if (powerUp.id === 'focus-crystal') {
            newStats.maxMana += (powerUp.value || 10);
          }
        } else if (powerUp.type === 'timed') {
          const expiresAt = new Date(Date.now() + (powerUp.duration || 30) * 60000).toISOString();
          const newPowerUp: ActivePowerUp = { id: powerUp.id, expiresAt };
          newStats.activePowerUps = [...prev.activePowerUps.filter(p => p.id !== powerUp.id), newPowerUp];
        }
        
        return newStats;
      });
      toast({ title: `Purchased ${powerUp.name}!`, description: powerUp.description });
    } else {
      toast({ title: "Not enough gold!", variant: 'destructive' });
    }
  };

  const handleAscension = () => {
    setStats(prev => ({
      ...prev,
      level: 1,
      points: 0,
      prestigeLevel: prev.prestigeLevel + 1,
      activeTitle: `Celestial Grade ${prev.prestigeLevel + 1}`,
      sagaPoints: prev.sagaPoints + 10,
      maxMana: prev.maxMana + 50
    }));
    confetti({ particleCount: 500, spread: 120, origin: { y: 0.3 } });
    toast({ title: "ASCENSION COMPLETE", description: "Your journey begins anew with celestial strength." });
  };

  const handleAddJournalEntry = (text: string) => {
    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      date: format(new Date(), 'yyyy-MM-dd'),
      text,
      createdAt: new Date().toISOString(),
    };
    setJournalEntries(prev => [...prev, newEntry]);
    toast({ title: 'Saga Entry Recorded', description: '+10% Focus Buff Active' });
  };

  const completedDaysSet = useMemo(() => {
    const dates = new Set<string>();
    tasks.forEach(t => {
      if (t.completed && t.completedAt) {
        dates.add(format(parseISO(t.completedAt), 'yyyy-MM-dd'));
      }
    });
    return dates;
  }, [tasks]);

  const journaledDaysSet = useMemo(() => {
    const dates = new Set<string>();
    journalEntries.forEach(e => dates.add(e.date));
    return dates;
  }, [journalEntries]);

  const filteredJournalEntries = useMemo(() => {
    if (!selectedDate) return [];
    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    return journalEntries.filter(e => e.date === dateStr);
  }, [journalEntries, selectedDate]);

  if (!mounted) return null;

  return (
    <div className={cn("min-h-screen flex flex-col transition-all duration-500", stats.skin !== 'default' && `theme-${stats.skin}`, "bg-background text-foreground")}>
      <Header />
      
      <AnimatePresence>
        {levelUpOverlay && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center bg-background/90" onClick={() => setLevelUpOverlay(null)}>
            <div className="text-center">
              <Trophy className="h-32 w-32 text-yellow-400 mx-auto mb-4 animate-bounce" />
              <h2 className="text-6xl font-black font-headline text-primary italic">LEVEL UP!</h2>
              <p className="text-2xl font-bold">You reached Level {levelUpOverlay}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-grow p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6 w-full">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-2">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                <h2 className="text-3xl font-black font-headline uppercase italic tracking-tighter text-primary">
                    {greeting}, {stats.userName}
                </h2>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1 flex items-center gap-2">
                    <Star className="h-3 w-3 text-yellow-500" /> Rank: {stats.activeTitle}
                </p>
            </motion.div>
            <Button variant="outline" size="sm" onClick={() => setIsSettingsOpen(true)} className="gap-2 font-black uppercase italic text-[10px]">
                <Settings className="h-4 w-4" /> Saga Settings
            </Button>
        </div>

        <CurrentWorldHero level={stats.level} />

        <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatsCard icon={<Star />} title="Level" value={`${stats.level}`} progress={(stats.points / levelUpThreshold(stats.level)) * 100} footerText={`${stats.points} / ${levelUpThreshold(stats.level)} XP`} />
          <StatsCard 
            icon={<Zap className={cn("text-blue-400", stats.mana >= stats.maxMana && "animate-pulse")} />} 
            title="Mana" 
            value={`${Math.floor(stats.mana)}/${stats.maxMana}`} 
            progress={(stats.mana / stats.maxMana) * 100} 
            footerText={stats.mana >= stats.maxMana ? "Overcharged!" : "Ethereal Energy"}
            customColor="bg-blue-500/20"
          />
          <StatsCard icon={<Coins />} title="Gold" value={stats.coins} footerText="Vaulted Treasure" />
          <Card className="bg-primary/10 border-2 border-primary/20">
             <CardHeader className="p-4 pb-2"><CardTitle className="text-[10px] uppercase font-black tracking-widest text-primary">Visual Skin</CardTitle></CardHeader>
             <CardContent className="p-4 pt-0">
                <Select value={stats.skin} onValueChange={(v: UISkin) => setStats(s => ({ ...s, skin: v }))}>
                  <SelectTrigger className="bg-background border-primary/20 h-8 text-xs font-black uppercase italic"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="default">Default</SelectItem>
                    <SelectItem value="cyberpunk">Cyberpunk</SelectItem>
                    <SelectItem value="retro">8-Bit</SelectItem>
                    <SelectItem value="parchment">Parchment</SelectItem>
                    <SelectItem value="abyss">Abyss</SelectItem>
                    <SelectItem value="sunset">Sunset</SelectItem>
                  </SelectContent>
                </Select>
             </CardContent>
          </Card>
        </section>

        <WorldMap currentLevel={stats.level} />

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-6">
            <HeroHub 
              heroClass={stats.heroClass}
              onSelectClass={(c) => setStats(s => ({ ...s, heroClass: c }))}
              materials={materials}
              sagaPoints={stats.sagaPoints}
              skills={skills}
              onUnlockSkill={(id) => {
                setSkills(prev => prev.map(s => s.id === id ? { ...s, unlocked: true } : s));
                setStats(s => ({ ...s, sagaPoints: s.sagaPoints - 1 }));
              }}
            />

            <TaskList 
              tasks={tasks} 
              onAddTask={handleAddTask} 
              onToggleTask={handleToggleTask}
              onDeleteTask={id => setTasks(prev => prev.filter(t => t.id !== id))}
              onAddSubTask={handleAddSubTask}
              onToggleSubTask={handleToggleSubTask}
              onEditTask={(id, text) => setTasks(prev => prev.map(t => t.id === id ? { ...t, text } : t))}
            />
            
            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-6">
                    <Card className="border-2 border-primary/10 overflow-hidden">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 border-b bg-muted/5">
                            <CardTitle className="text-sm font-black font-headline uppercase italic">Saga Calendar</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-4">
                            {selectedDate && (
                              <ProductivityCalendar 
                                  selectedDate={selectedDate} 
                                  onDateSelect={setSelectedDate} 
                                  completedDays={completedDaysSet}
                                  journaledDays={journaledDaysSet}
                              />
                            )}
                        </CardContent>
                    </Card>
                    <FocusTipCard />
                </div>
                <div className="space-y-6">
                    {selectedDate && (
                      <Journaling 
                          entries={filteredJournalEntries}
                          onAddEntry={handleAddJournalEntry}
                          onDeleteEntry={(id) => setJournalEntries(prev => prev.filter(e => e.id !== id))}
                          selectedDate={selectedDate}
                      />
                    )}
                </div>
            </div>

            {stats.level >= 50 && (
                <Card className="border-4 border-yellow-500 bg-yellow-500/10 p-6 flex flex-col items-center gap-4">
                    <Trophy className="h-12 w-12 text-yellow-500" />
                    <h3 className="text-2xl font-black uppercase italic">Celestial Ascension</h3>
                    <p className="text-sm text-center">You have reached the peak of potential. Ascension resets your level but grants permanent titles.</p>
                    <Button onClick={handleAscension} className="bg-yellow-500 hover:bg-yellow-600 font-black uppercase italic">Ascend</Button>
                </Card>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <DailyGoals 
                tasksCompletedToday={tasks.filter(t => t.completed && t.completedAt && isToday(parseISO(t.completedAt))).length}
                totalTasks={tasks.length}
                focusTimeToday={stats.focusTimeToday}
                focusGoal={stats.focusGoal}
                onSetFocusGoal={(g) => setStats(s => ({ ...s, focusGoal: g }))}
            />
            <PomodoroTimer 
                mana={stats.mana}
                level={stats.level}
                onUseSpell={handleUseSpell}
                isPowerUpActive={stats.activePowerUps.some(p => new Date(p.expiresAt) > new Date())}
                onSessionComplete={(mode, duration) => {
                    const xpBonus = skills.find(s => s.id === 'xp-1')?.unlocked ? 75 : 50;
                    addPoints(xpBonus, 10, 20);
                    setStats(s => ({ ...s, focusTimeToday: s.focusTimeToday + 25 }));
                }} 
                onStateChange={(state) => setIsTimerActive(state.isActive)} 
            />
            <PetCompanion 
                status={adventure.active ? "adventuring" : (isTimerActive ? "focusing" : "idle")} 
                accessories={[]} 
                name={stats.activeTitle} 
                onSetName={() => {}} 
                ownedPets={['focus-blob', 'cogni-cat', 'scholar-owl', 'zenith-dragon']} 
                activePetIndex={stats.level >= 20 ? 3 : stats.level >= 10 ? 2 : stats.level >= 5 ? 1 : 0} 
                onSwitchPet={() => {}} 
                petId="focus-blob"
            />
            <CompanionAdventures 
                onStartAdventure={(opt) => setAdventure({ active: true, name: opt.name, returnTime: new Date(Date.now() + opt.duration * 60000).toISOString() })} 
                adventure={adventure} 
                adventureOptions={ADVENTURE_OPTIONS} 
            />
            <ShopTriggerCard onOpen={() => setIsShopOpen(true)} />
            <MusicPlayer playlistUrl="https://open.spotify.com/embed/playlist/37i9dQZF1DX4sWSpwq3LiO" onSetPlaylist={() => {}} />
          </aside>
        </section>
      </main>

      <footer className="mt-auto py-8 text-center border-t bg-muted/5">
        <div className="flex flex-col items-center gap-2">
            <p className="text-xs font-black uppercase italic tracking-widest text-muted-foreground">
                Made with <Heart className="inline h-3 w-3 text-red-500 fill-red-500 animate-pulse" /> by Aadi Vinayak A Pillai
            </p>
            <p className="text-[10px] font-bold text-muted-foreground/60 uppercase">
                With love from Google
            </p>
        </div>
      </footer>

      <PowerUpShop 
        open={isShopOpen} 
        onOpenChange={setIsShopOpen} 
        coins={stats.coins} 
        onBuyPowerUp={handleBuyPowerUp} 
        canSaveStreak={true} 
      />

      <Dialog open={isSettingsOpen} onOpenChange={setIsSettingsOpen}>
        <DialogContent className="sm:max-w-md">
            <DialogHeader>
                <DialogTitle className="font-black font-headline uppercase italic">Hero Profile</DialogTitle>
                <DialogDescription>Change your identity in the Saga.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
                <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest">Hero Name</label>
                    <Input 
                        value={stats.userName} 
                        onChange={(e) => setStats(s => ({ ...s, userName: e.target.value }))}
                        placeholder="Enter hero name..."
                        className="font-bold"
                    />
                </div>
                <div className="p-4 bg-muted/20 rounded-xl border border-dashed border-muted-foreground/30 text-center">
                    <User className="h-12 w-12 mx-auto mb-2 text-muted-foreground/50" />
                    <p className="text-[10px] font-bold text-muted-foreground uppercase">Identity synchronized locally.</p>
                </div>
            </div>
            <DialogFooter>
                <Button onClick={() => setIsSettingsOpen(false)} className="w-full font-black uppercase italic">Update Identity</Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
      
      <AnimatePresence>
        {lootBoxReward && (
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="fixed bottom-10 right-10 z-[110] p-6 bg-card border-2 border-primary rounded-2xl shadow-2xl flex items-center gap-4 cursor-pointer" onClick={() => setLootBoxReward(null)}>
            <Gift className="h-8 w-8 text-primary animate-bounce" />
            <div>
              <p className="text-xs font-bold text-primary uppercase">Loot Gained!</p>
              <p className="text-xl font-black">+{lootBoxReward.amount} {lootBoxReward.type.toUpperCase()}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
