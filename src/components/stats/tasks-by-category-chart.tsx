'use client';
import { Pie, PieChart, ResponsiveContainer, Tooltip, Cell } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

interface TasksByCategoryChartProps {
    data: {
        name: string;
        value: number;
    }[];
}

const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#0088fe", "#00c49f"];

export default function TasksByCategoryChart({ data }: TasksByCategoryChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Quests by Category</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={{}} className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
                {data.length > 0 ? (
                    <PieChart>
                        <Tooltip content={<ChartTooltipContent nameKey="name" />} />
                        <Pie
                            data={data}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            outerRadius={100}
                            label={(entry) => `${entry.name} (${entry.value})`}
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                    </PieChart>
                ) : (
                    <div className="flex items-center justify-center h-full text-muted-foreground">
                        <p>No completed quests with categories yet.</p>
                    </div>
                )}
            </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
