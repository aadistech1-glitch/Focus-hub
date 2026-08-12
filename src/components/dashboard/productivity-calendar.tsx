
'use client';

import { useState } from 'react';
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  startOfWeek,
  endOfWeek,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
  isFuture,
} from 'date-fns';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';

type Props = {
  selectedDate?: Date;
  onDateSelect: (date: Date) => void;
  completedDays: Set<string>;
  journaledDays: Set<string>;
};

export default function ProductivityCalendar({
  selectedDate,
  onDateSelect,
  completedDays,
  journaledDays,
}: Props) {
  const [currentMonth, setCurrentMonth] = useState(selectedDate || new Date());

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);

  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const days = eachDayOfInterval({
    start: calendarStart,
    end: calendarEnd,
  });

  const previousMonth = () => {
    setCurrentMonth(prev => subMonths(prev, 1));
  };

  const nextMonth = () => {
    setCurrentMonth(prev => addMonths(prev, 1));
  };

  return (
    <div className="bg-card p-4 rounded-xl border shadow-sm w-full max-w-sm mx-auto">
      <div className="flex justify-between items-center text-center font-semibold mb-4">
        <Button variant="ghost" size="icon" onClick={previousMonth} aria-label="Previous month">
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <span className="font-headline">{format(currentMonth, 'MMMM yyyy')}</span>
        <Button variant="ghost" size="icon" onClick={nextMonth} aria-label="Next month">
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="grid grid-cols-7 text-[10px] uppercase font-black text-muted-foreground mb-2">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
          <div key={d} className="text-center">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map(day => {
          const dateKey = format(day, 'yyyy-MM-dd');
          
          const isSelected = selectedDate && isSameDay(day, selectedDate);
          const isCurrentMonth = isSameMonth(day, currentMonth);
          const isCompleted = completedDays.has(dateKey);
          const isJournaled = journaledDays.has(dateKey);
          const isFutureDay = isFuture(day) && !isSameDay(day, new Date());
          const isPerfectDay = isCompleted && isJournaled;

          return (
            <button
              key={day.toISOString()}
              onClick={() => !isFutureDay && onDateSelect(day)}
              className={cn(
                'h-10 w-full rounded-lg text-xs font-bold flex flex-col items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 relative',
                isCurrentMonth ? 'text-foreground' : 'text-muted-foreground/30',
                isSelected
                  ? 'bg-primary text-primary-foreground scale-105 shadow-lg z-10'
                  : isFutureDay
                  ? 'bg-muted/10 opacity-40 cursor-not-allowed'
                  : [
                      'hover:bg-accent hover:text-accent-foreground',
                      isPerfectDay && 'bg-amber-500/20 text-amber-600 border border-amber-500/40 shadow-[0_0_10px_rgba(245,158,11,0.1)]',
                      isCompleted && !isJournaled && 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-600',
                      !isCompleted && isJournaled && 'bg-sky-500/10 border border-sky-500/20 text-sky-600',
                      !isCompleted && !isJournaled && 'bg-secondary/50',
                  ]
              )}
            >
              <span>{format(day, 'd')}</span>
              <div className="flex gap-0.5 mt-0.5">
                  {isCompleted && <div className={cn("w-1 h-1 rounded-full", isPerfectDay ? "bg-amber-600" : "bg-emerald-500")} />}
                  {isJournaled && <div className={cn("w-1 h-1 rounded-full", isPerfectDay ? "bg-amber-600" : "bg-sky-500")} />}
              </div>
              {isPerfectDay && !isSelected && (
                <div className="absolute -top-1 -right-1">
                   <Trophy className="h-2.5 w-2.5 text-amber-500 fill-amber-500" />
                </div>
              )}
            </button>
          );
        })}
      </div>
      
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[8px] font-black uppercase text-muted-foreground/80 tracking-widest border-t pt-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-amber-500 rounded-full" />
          <span>Saga Champion</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full" />
          <span>Quests Done</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-sky-500 rounded-full" />
          <span>Journaled</span>
        </div>
      </div>
    </div>
  );
}
