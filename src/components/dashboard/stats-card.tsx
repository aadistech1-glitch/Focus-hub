'use client';

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface StatsCardProps {
  icon: React.ReactNode;
  title: string;
  value: string | number;
  progress?: number;
  footerText?: string;
  customColor?: string;
}

export default function StatsCard({ icon, title, value, progress, footerText, customColor }: StatsCardProps) {
  return (
    <motion.div
      className="h-full"
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2, ease: "easeInOut" }}
    >
      <Card className={cn("flex flex-col h-full bg-card/50 dark:bg-card overflow-hidden", customColor)}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">{title}</CardTitle>
          <div className="p-2 bg-primary/10 rounded-md text-primary">{icon}</div>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold font-headline">{value}</div>
          {progress !== undefined && (
            <div className="relative mt-2">
               <Progress value={progress} className="h-2" />
               {customColor && (
                 <motion.div 
                    className="absolute inset-0 bg-white/20 blur-sm pointer-events-none"
                    animate={{ opacity: [0, 0.5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                 />
               )}
            </div>
          )}
        </CardContent>
        {footerText && (
          <CardFooter className="mt-auto">
            <p className="text-xs text-muted-foreground">{footerText}</p>
          </CardFooter>
        )}
      </Card>
    </motion.div>
  );
}
