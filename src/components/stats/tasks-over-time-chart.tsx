'use client';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

interface TasksOverTimeChartProps {
    data: {
        date: string;
        tasks: number;
    }[];
}

export default function TasksOverTimeChart({ data }: TasksOverTimeChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Quests Completed (Last 30 Days)</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={{}} className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 20, right: 20, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis 
                        dataKey="date" 
                        tickLine={false} 
                        axisLine={false} 
                        tickMargin={8}
                        fontSize={12}
                    />
                    <YAxis 
                        allowDecimals={false} 
                        tickLine={false} 
                        axisLine={false} 
                    />
                    <Tooltip 
                        cursor={{ fill: 'hsl(var(--secondary))' }} 
                        content={<ChartTooltipContent />} 
                    />
                    <Bar dataKey="tasks" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Tasks" />
                </BarChart>
            </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
