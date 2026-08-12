
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardTitle, CardDescription } from '@/components/ui/card';
import { Coins, Zap, Shield, PlusCircle, ChevronsUp, CircleDollarSign, FlaskConical, Map, Sparkles, Gem } from 'lucide-react';
import type { PowerUp } from '@/lib/types';

const availablePowerUps: PowerUp[] = [
  { id: 'double-xp', name: 'Double XP Potion', description: 'Earn 2x XP from all sources for 30 minutes.', cost: 100, type: 'timed', duration: 30 },
  { id: 'coin-doubler', name: 'Coin Doubler Elixir', description: 'Earn 2x Coins from all sources for 1 hour.', cost: 150, type: 'timed', duration: 60 },
  { id: 'xp-boost', name: 'Instant XP Boost', description: 'Instantly gain 50 XP to help you level up.', cost: 75, type: 'instant', value: 50 },
  { id: 'streak-saver', name: 'Streak Saver Amulet', description: 'Use to restore your streak if it broke yesterday. One-time use.', cost: 250, type: 'instant' },
  { id: 'mana-potion', name: 'Mana Overdrive', description: 'Instantly refills 100 Mana shards.', cost: 60, type: 'instant', value: 100 },
  { id: 'treasure-map', name: 'Legendary Map', description: 'Reveals a hidden quest that grants 200 XP.', cost: 200, type: 'instant' },
  { id: 'focus-crystal', name: 'Focus Crystal', description: 'Permanently increases Max Mana by 10.', cost: 500, type: 'instant', value: 10 },
  { id: 'luck-charm', name: 'Lucky Clover', description: 'Increases Loot Box drop rate for 2 hours.', cost: 180, type: 'timed', duration: 120 },
];

const powerUpIcons: Record<string, React.ReactNode> = {
    'double-xp': <ChevronsUp className="h-5 w-5 text-yellow-400" />,
    'coin-doubler': <CircleDollarSign className="h-5 w-5 text-green-400" />,
    'xp-boost': <PlusCircle className="h-5 w-5 text-blue-400" />,
    'streak-saver': <Shield className="h-5 w-5 text-red-400" />,
    'mana-potion': <FlaskConical className="h-5 w-5 text-blue-500" />,
    'treasure-map': <Map className="h-5 w-5 text-orange-400" />,
    'focus-crystal': <Gem className="h-5 w-5 text-cyan-400" />,
    'luck-charm': <Sparkles className="h-5 w-5 text-emerald-400" />,
};

interface PowerUpShopProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  coins: number;
  onBuyPowerUp: (powerUp: PowerUp) => void;
  canSaveStreak: boolean;
}

export default function PowerUpShop({ 
    open, 
    onOpenChange, 
    coins, 
    onBuyPowerUp, 
    canSaveStreak, 
}: PowerUpShopProps) {

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-headline text-2xl font-black uppercase italic italic">
            <Zap className="text-primary animate-pulse" />
            The Arcane Shop
          </DialogTitle>
          <DialogDescription className="font-bold text-muted-foreground">
            Spend your hard-earned gold on powerful artifacts and scrolls.
          </DialogDescription>
        </DialogHeader>
        <div className="text-center font-black text-2xl flex items-center justify-center gap-2 mb-4 p-4 bg-primary/10 rounded-xl border-2 border-primary/20">
            <Coins className="text-yellow-500 h-8 w-8" />
            <span>{coins} GOLD</span>
        </div>
        <div className="py-4 grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[60vh] overflow-y-auto px-1">
            {availablePowerUps.map((powerUp) => (
                <Card key={powerUp.id} className="hover:border-primary transition-all duration-300 group border-2">
                <CardContent className="p-4 flex flex-col justify-between h-full">
                    <div className="mb-4">
                    <CardTitle className="text-base flex items-center gap-2 font-black uppercase italic italic">
                        {powerUpIcons[powerUp.id]}
                        {powerUp.name}
                    </CardTitle>
                    <CardDescription className="text-xs mt-2 font-semibold">{powerUp.description}</CardDescription>
                    </div>
                    <div className="flex items-center justify-between">
                       <p className="text-sm font-black text-primary">{powerUp.cost} GOLD</p>
                       <Button 
                        size="sm"
                        onClick={() => onBuyPowerUp(powerUp)} 
                        disabled={coins < powerUp.cost || (powerUp.id === 'streak-saver' && !canSaveStreak)}
                        className="font-black uppercase italic italic text-[10px]"
                        >
                        Purchase
                        </Button>
                    </div>
                </CardContent>
                </Card>
            ))}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} className="font-black uppercase italic italic">
            Close Shop
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
