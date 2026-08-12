
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { type JournalEntry } from '@/lib/types';
import { format, parseISO } from 'date-fns';
import { Trash2, BookOpen, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface JournalingProps {
  entries: JournalEntry[];
  onAddEntry: (text: string) => void;
  onDeleteEntry: (id: string) => void;
  selectedDate: Date;
}

export default function Journaling({ entries, onAddEntry, onDeleteEntry, selectedDate }: JournalingProps) {
  const [newEntryText, setNewEntryText] = useState('');

  const handleAddEntry = () => {
    if (newEntryText.trim()) {
      onAddEntry(newEntryText);
      setNewEntryText('');
    }
  };

  const isToday = format(selectedDate, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');

  return (
    <Card className="border-2 border-primary/10">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 border-b bg-muted/5">
        <CardTitle className="text-sm font-black font-headline uppercase italic">
          {isToday ? 'Today\'s Reflection' : `Saga Log: ${format(selectedDate, 'MMM d')}`}
        </CardTitle>
        <BookOpen className="h-4 w-4 text-primary" />
      </CardHeader>
      <CardContent className="pt-4">
        <ScrollArea className="h-48 pr-4">
          {entries.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-2">
              <Sparkles className="h-8 w-8 text-muted-foreground/20" />
              <p className="text-xs text-muted-foreground font-bold uppercase">No entries for this date</p>
            </div>
          ) : (
            <ul className="space-y-3">
              <AnimatePresence>
                {entries.map(entry => (
                  <motion.li
                    key={entry.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="p-3 bg-secondary/30 rounded-xl text-sm border border-border/50"
                  >
                    <div className="flex justify-between items-start">
                        <p className="flex-grow whitespace-pre-wrap font-medium">{entry.text}</p>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-muted-foreground hover:text-destructive shrink-0"
                            onClick={() => onDeleteEntry(entry.id)}
                        >
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </div>
                    <p className="text-[10px] font-black uppercase text-primary mt-2">
                      Recorded at {format(parseISO(entry.createdAt), 'h:mm a')}
                    </p>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}
        </ScrollArea>
      </CardContent>
      {isToday && (
        <CardFooter className="flex-col items-stretch space-y-2 bg-muted/5 pt-4">
          <Textarea
            placeholder="Reflect on your achievements or obstacles today..."
            value={newEntryText}
            onChange={e => setNewEntryText(e.target.value)}
            className="min-h-[100px] bg-background/50 text-sm"
          />
          <Button onClick={handleAddEntry} className="w-full font-black uppercase italic tracking-wider">Record to Saga</Button>
        </CardFooter>
      )}
    </Card>
  );
}
