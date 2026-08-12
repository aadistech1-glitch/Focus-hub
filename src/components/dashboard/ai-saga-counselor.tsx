
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, Loader2, MessageSquareText } from 'lucide-react';
import { getSagaAdvice } from '@/ai/flows/saga-ai-flows';
import { motion, AnimatePresence } from 'framer-motion';

interface AISagaCounselorProps {
  level: number;
  streak: number;
  tasksCompletedToday: number;
  pendingTasks: string[];
}

export default function AISagaCounselor({ level, streak, tasksCompletedToday, pendingTasks }: AISagaCounselorProps) {
  const [advice, setAdvice] = useState<{ message: string; strategy: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGetAdvice = async () => {
    setLoading(true);
    try {
      const result = await getSagaAdvice({ level, streak, tasksCompletedToday, pendingTasks });
      setAdvice(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-primary/50 bg-primary/5">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-medium font-headline flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          Saga Counselor
        </CardTitle>
      </CardHeader>
      <CardContent className="min-h-[100px] flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-center py-4"
            >
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </motion.div>
          ) : advice ? (
            <motion.div
              key="advice"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <p className="text-sm font-semibold italic text-primary">"{advice.message}"</p>
              <div className="p-3 bg-background/50 rounded-md border border-primary/20">
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">Strategy:</p>
                <p className="text-sm">{advice.strategy}</p>
              </div>
            </motion.div>
          ) : (
            <motion.p
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm text-muted-foreground text-center py-4"
            >
              Seek guidance from the Saga Counselor to optimize your journey.
            </motion.p>
          )}
        </AnimatePresence>
      </CardContent>
      <CardFooter>
        <Button 
          onClick={handleGetAdvice} 
          disabled={loading} 
          className="w-full gap-2"
          variant={advice ? "outline" : "default"}
        >
          {loading ? "Consulting..." : advice ? "Refresh Guidance" : "Consult Counselor"}
          <MessageSquareText className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
