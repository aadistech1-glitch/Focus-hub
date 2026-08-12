
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Map, Timer } from 'lucide-react';
import type { Adventure, AdventureOption } from '@/lib/types';

interface CompanionAdventuresProps {
    onStartAdventure: (option: AdventureOption) => void;
    adventure: Adventure;
    adventureOptions: AdventureOption[];
}

function formatTime(seconds: number) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export default function CompanionAdventures({ onStartAdventure, adventure, adventureOptions }: CompanionAdventuresProps) {
    const [timeLeft, setTimeLeft] = useState<number | null>(null);

    useEffect(() => {
        if (adventure.active && adventure.returnTime) {
            const calculateRemaining = () => {
                const remaining = new Date(adventure.returnTime!).getTime() - Date.now();
                 if (remaining > 0) {
                    setTimeLeft(Math.ceil(remaining / 1000));
                } else {
                    setTimeLeft(0);
                }
            }
            calculateRemaining();
            const interval = setInterval(calculateRemaining, 1000);
            return () => clearInterval(interval);
        } else {
            setTimeLeft(null);
        }
    }, [adventure]);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-medium font-headline">Companion Adventures</CardTitle>
        <Map className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {adventure.active ? (
            <div className="text-center space-y-2">
                <p className="text-sm text-muted-foreground">Your companion is on the "{adventure.name}" adventure!</p>
                <div className="flex items-center justify-center gap-2 text-2xl font-bold font-headline text-primary">
                    <Timer className="h-6 w-6" />
                    <span>{timeLeft !== null ? formatTime(timeLeft) : '...'}</span>
                </div>
                <p className="text-xs text-muted-foreground">They will return with treasure.</p>
            </div>
        ) : (
             <div className="space-y-3">
                <p className="text-sm text-muted-foreground">Send your companion on an adventure to find treasures!</p>
                {adventureOptions.map(option => (
                    <Card key={option.id} className="p-3 hover:bg-accent transition-colors">
                        <div className="flex justify-between items-center gap-2">
                            <div className="flex-grow">
                                <p className="font-semibold">{option.name}</p>
                                <p className="text-xs text-muted-foreground">{option.description}</p>
                                <p className="text-xs text-muted-foreground mt-1">
                                    Duration: {option.duration} mins | Reward: {option.minReward}-{option.maxReward} coins
                                </p>
                            </div>
                            <Button onClick={() => onStartAdventure(option)} size="sm" className="shrink-0">Go</Button>
                        </div>
                    </Card>
                ))}
            </div>
        )}
      </CardContent>
    </Card>
  );
}
