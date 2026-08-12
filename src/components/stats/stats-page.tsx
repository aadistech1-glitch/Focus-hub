'use client';

import { useState, useEffect } from 'react';
import type { Task } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import TasksByCategoryChart from './tasks-by-category-chart';
import TasksOverTimeChart from './tasks-over-time-chart';
import { subDays, format, isWithinInterval, startOfDay, endOfDay, parseISO } from 'date-fns';
import { Award, CheckCircle, BarChart2, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };
  
const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 },
};

export default function StatsPage() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [stats, setStats] = useState({ tasksCompleted: 0, bossesDefeated: 0, streak: 0 });

    useEffect(() => {
        try {
            const savedTasks = localStorage.getItem('eduFocusTasks');
            if (savedTasks) {
                setTasks(JSON.parse(savedTasks));
            }
            const savedStats = localStorage.getItem('eduFocusStats');
            if (savedStats) {
                setStats(JSON.parse(savedStats));
            }
        } catch (e) {
            console.error('Failed to parse data from localStorage', e);
        }
    }, []);

    const completedTasks = tasks.filter(t => t.completed);

    const tasksOverTimeData = Array.from({ length: 30 }).map((_, i) => {
        const date = subDays(new Date(), 29 - i);
        const count = completedTasks.filter(task => {
            if (!task.completedAt) return false;
            const completedDate = parseISO(task.completedAt);
            return isWithinInterval(completedDate, { start: startOfDay(date), end: endOfDay(date) });
        }).length;
        return {
            date: format(date, 'MMM d'),
            tasks: count,
        };
    });

    const categoryData = completedTasks.reduce((acc, task) => {
        const category = task.category || 'Uncategorized';
        if (!acc[category]) {
            acc[category] = { name: category, value: 0 };
        }
        acc[category].value += 1;
        return acc;
    }, {} as Record<string, {name: string; value: number}>);

    const categoryChartData = Object.values(categoryData);

    return (
        <motion.div 
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="show"
        >
            <motion.h1 variants={itemVariants} className="text-3xl font-bold font-headline text-foreground">Your Saga Log</motion.h1>
            
            <motion.div variants={itemVariants} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Quests Completed</CardTitle>
                        <CheckCircle className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.tasksCompleted}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Bosses Defeated</CardTitle>
                        <Award className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.bossesDefeated}</div>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.streak} days</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
                        <BarChart2 className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {tasks.length > 0 ? `${Math.round((completedTasks.length / tasks.length) * 100)}%` : 'N/A'}
                        </div>
                    </CardContent>
                </Card>
            </motion.div>

            <motion.div variants={itemVariants} className="grid lg:grid-cols-5 gap-6">
                <div className="lg:col-span-3">
                    <TasksOverTimeChart data={tasksOverTimeData} />
                </div>
                <div className="lg:col-span-2">
                    <TasksByCategoryChart data={categoryChartData} />
                </div>
            </motion.div>
        </motion.div>
    );
}
