
'use client';

import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { AnimatePresence, motion } from 'framer-motion';
import { useState, useMemo } from 'react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Form, FormControl, FormField, FormItem, FormMessage, FormLabel } from '@/components/ui/form';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Trash2, 
  Plus, 
  Flame, 
  ShieldCheck, 
  Edit, 
  Sword, 
  Zap, 
  Heart, 
  ScrollText, 
  Check, 
  Clock, 
  Filter,
  Tag
} from 'lucide-react';
import type { Task, SubTask } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';
import { isToday, parseISO } from 'date-fns';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';

interface TaskListProps {
  tasks: Task[];
  onAddTask: (text: string, category: string, isHardMode: boolean, isRecurring: boolean, recurrence: 'daily' | 'weekly' | undefined, isBoss: boolean) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onAddSubTask: (bossId: string, subTaskText: string) => void;
  onToggleSubTask: (bossId: string, subTaskId: string) => void;
  onEditTask: (id: string, newText: string) => void;
}

const formSchema = z.object({
  taskText: z.string().min(3, "Mission name too short"),
  category: z.string().min(1, "Category is required"),
  isHardMode: z.boolean(),
  isRecurring: z.boolean(),
  isBoss: z.boolean(),
  recurrence: z.enum(['daily', 'weekly']).optional(),
});

export default function TaskList({ 
  tasks, 
  onAddTask, 
  onToggleTask, 
  onDeleteTask, 
  onAddSubTask, 
  onToggleSubTask, 
  onEditTask 
}: TaskListProps) {
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [newSubTaskInput, setNewSubTaskInput] = useState<{ [key: string]: string }>({});

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { 
      taskText: '', 
      category: 'General', 
      isHardMode: false, 
      isRecurring: false, 
      isBoss: false 
    },
  });

  const categories = useMemo(() => {
    const cats = new Set<string>();
    tasks.forEach(t => {
      if (t.category) cats.add(t.category);
    });
    return Array.from(cats);
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    // Show incomplete tasks OR tasks completed today
    let list = tasks.filter(t => {
        if (!t.completed) return true;
        if (t.completedAt) {
            try {
                return isToday(parseISO(t.completedAt));
            } catch (e) {
                return false;
            }
        }
        return false;
    });

    if (activeFilter !== 'all') {
      list = list.filter(t => t.category === activeFilter);
    }
    return list;
  }, [tasks, activeFilter]);

  const activeQuestCount = useMemo(() => {
    return tasks.filter(t => !t.completed).length;
  }, [tasks]);

  const onSubmit: SubmitHandler<z.infer<typeof formSchema>> = (data) => {
    onAddTask(data.taskText, data.category, data.isHardMode, data.isRecurring, data.recurrence, data.isBoss);
    form.reset({
      taskText: '',
      category: data.category, 
      isHardMode: false,
      isRecurring: false,
      isBoss: false
    });
  };

  const startEditing = (task: Task) => {
    setEditingTaskId(task.id);
    setEditingText(task.text);
  };

  const saveEdit = () => {
    if (editingTaskId && editingText.trim()) {
      onEditTask(editingTaskId, editingText.trim());
      setEditingTaskId(null);
    }
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'Legendary': return 'text-yellow-500 border-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]';
      case 'Epic': return 'text-purple-500 border-purple-500';
      case 'Rare': return 'text-blue-500 border-blue-500';
      default: return 'text-muted-foreground';
    }
  };

  const handleSubTaskAdd = (bossId: string) => {
    const text = newSubTaskInput[bossId];
    if (text?.trim()) {
      onAddSubTask(bossId, text.trim());
      setNewSubTaskInput(prev => ({ ...prev, [bossId]: '' }));
    }
  };

  return (
    <Card className="border-2 shadow-2xl overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20">
      <CardHeader className="flex flex-col space-y-4 pb-4 border-b bg-muted/20">
        <div className="flex flex-row items-center justify-between w-full">
          <CardTitle className="text-xl font-black font-headline tracking-tighter uppercase italic flex items-center gap-2">
            <ScrollText className="h-6 w-6 text-primary" /> Quest Log
          </CardTitle>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Select value={activeFilter} onValueChange={setActiveFilter}>
              <SelectTrigger className="w-[140px] h-8 text-[10px] font-black uppercase italic">
                <SelectValue placeholder="All Quests" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Quests</SelectItem>
                {categories.map(cat => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Badge className="bg-primary/20 text-primary border-primary/30 uppercase italic font-black px-3 py-1">
              {activeQuestCount} active
            </Badge>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pt-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pb-6 mb-6 border-b border-dashed border-primary/20">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-2">
              <FormField control={form.control} name="taskText" render={({ field }) => (
                <FormItem className="md:col-span-8">
                  <FormControl>
                    <Input 
                      className="h-12 text-lg font-bold bg-background/50 border-primary/20" 
                      placeholder="Declare your next mission..." 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="category" render={({ field }) => (
                <FormItem className="md:col-span-3">
                  <FormControl>
                    <div className="relative">
                      <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground" />
                      <Input 
                        className="h-12 pl-8 text-xs font-black uppercase italic bg-background/50 border-primary/20" 
                        placeholder="Category" 
                        {...field} 
                      />
                    </div>
                  </FormControl>
                </FormItem>
              )} />
              <Button type="submit" className="md:col-span-1 h-12 w-full rounded-xl shadow-lg hover:scale-105 transition-transform">
                <Plus />
              </Button>
            </div>
            
            <div className="flex flex-wrap gap-4 px-2">
               <FormField control={form.control} name="isHardMode" render={({ field }) => (
                <FormItem className="flex items-center gap-2 space-y-0">
                  <FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                  <FormLabel className="flex items-center gap-1 font-black text-[10px] uppercase cursor-pointer text-orange-500"><Flame className="h-3 w-3" /> Hard Mode</FormLabel>
                </FormItem>
              )} />
              <FormField control={form.control} name="isBoss" render={({ field }) => (
                <FormItem className="flex items-center gap-2 space-y-0">
                  <FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                  <FormLabel className="flex items-center gap-1 font-black text-[10px] uppercase cursor-pointer text-purple-500"><ShieldCheck className="h-3 w-3" /> Boss Quest</FormLabel>
                </FormItem>
              )} />
            </div>
          </form>
        </Form>

        <ScrollArea className="h-[500px] pr-4">
          <div className="space-y-4">
            <ul className="space-y-3">
              <AnimatePresence mode="popLayout">
                {filteredTasks.map((task) => (
                  <motion.li 
                    key={task.id} 
                    layout 
                    initial={{ opacity: 0, scale: 0.95 }} 
                    animate={{ opacity: 1, scale: 1 }} 
                    exit={{ opacity: 0, x: -100 }} 
                    className="group"
                  >
                    {task.isBoss ? (
                      <Card className="border-2 border-purple-500 overflow-hidden relative bg-black/40 backdrop-blur-sm">
                        <CardHeader className="p-4 bg-gradient-to-r from-purple-900/30 to-transparent">
                          <div className="flex items-center gap-3">
                             <div className="p-2 bg-purple-600 rounded-lg shadow-lg"><Sword className="h-5 w-5 text-white" /></div>
                             <div className="flex-grow">
                               {editingTaskId === task.id ? (
                                 <div className="flex items-center gap-2">
                                   <Input 
                                     value={editingText} 
                                     onChange={e => setEditingText(e.target.value)}
                                     onKeyDown={e => e.key === 'Enter' && saveEdit()}
                                     className="h-8 font-black uppercase"
                                     autoFocus
                                   />
                                   <Button size="icon" className="h-8 w-8" onClick={saveEdit}><Check /></Button>
                                 </div>
                               ) : (
                                 <h3 className={cn("text-lg font-black font-headline uppercase italic tracking-tighter leading-tight", task.completed && "line-through opacity-40")}>
                                   {task.text}
                                 </h3>
                               )}
                               <div className="flex items-center gap-2 mt-1">
                                 <Badge className={cn("text-[9px] uppercase font-black px-2 py-0", getRarityColor(task.rarity || 'Common'))}>
                                   {task.rarity}
                                 </Badge>
                                 <Badge variant="secondary" className="text-[8px] uppercase font-black px-2 py-0">Boss</Badge>
                                 <Badge variant="outline" className="text-[8px] uppercase font-black px-2 py-0 border-purple-500/30 text-purple-300">
                                   {task.category}
                                 </Badge>
                               </div>
                             </div>
                             <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                               <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => startEditing(task)} disabled={task.completed}><Edit className="h-4 w-4" /></Button>
                               <Button variant="ghost" size="icon" onClick={() => onDeleteTask(task.id)} className="h-8 w-8 text-destructive"><Trash2 className="h-4 w-4" /></Button>
                             </div>
                          </div>
                          
                          <div className="mt-4">
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-[9px] font-black uppercase tracking-widest text-red-400 flex items-center gap-1">
                                Boss Health <Heart className="h-2 w-2 animate-pulse fill-red-400" />
                              </span>
                              <span className="text-[10px] font-black tabular-nums">
                                {task.subTasks && task.subTasks.length > 0 
                                  ? Math.round((1 - (task.subTasks.filter(st => st.completed).length / task.subTasks.length)) * 100)
                                  : 100}%
                              </span>
                            </div>
                            <Progress 
                              value={task.subTasks && task.subTasks.length > 0 
                                ? (1 - (task.subTasks.filter(st => st.completed).length / task.subTasks.length)) * 100
                                : 100
                              } 
                              className="h-2 bg-red-950/50 [&>div]:bg-red-500" 
                            />
                          </div>
                        </CardHeader>
                        <CardContent className="p-4 bg-muted/5 space-y-3">
                          {task.subTasks?.map(st => (
                            <div key={st.id} className="flex items-center gap-3 p-3 bg-background/30 rounded-xl border border-border/50 transition-colors hover:bg-background/50">
                              <Checkbox checked={st.completed} onCheckedChange={() => onToggleSubTask(task.id, st.id)} className="h-5 w-5" />
                              <span className={cn("text-xs font-bold uppercase tracking-tight", st.completed && "line-through opacity-40")}>
                                {st.text}
                              </span>
                            </div>
                          ))}
                          
                          {!task.completed && (
                            <div className="flex items-center gap-2 pt-2 border-t border-dashed border-purple-500/20">
                              <Input 
                                placeholder="Add reinforcement sub-task..."
                                className="h-8 text-[10px] font-bold bg-background/20"
                                value={newSubTaskInput[task.id] || ''}
                                onChange={(e) => setNewSubTaskInput(prev => ({ ...prev, [task.id]: e.target.value }))}
                                onKeyDown={(e) => e.key === 'Enter' && handleSubTaskAdd(task.id)}
                              />
                              <Button 
                                size="sm" 
                                variant="outline" 
                                className="h-8 px-2"
                                onClick={() => handleSubTaskAdd(task.id)}
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ) : (
                      <div className={cn(
                        "flex items-center gap-4 p-4 rounded-2xl border-2 transition-all hover:translate-x-1 group/item", 
                        task.completed ? "bg-muted/10 opacity-60 border-transparent" : "bg-card border-border hover:border-primary/30"
                      )}>
                         <Checkbox checked={task.completed} onCheckedChange={() => onToggleTask(task.id)} className="h-6 w-6" />
                         <div className="flex-grow">
                            <div className="flex items-center gap-2">
                              {task.rarity === 'Legendary' && <Zap className="h-3 w-3 text-yellow-500 animate-pulse" />}
                              {editingTaskId === task.id ? (
                                 <div className="flex items-center gap-2">
                                   <Input 
                                     value={editingText} 
                                     onChange={e => setEditingText(e.target.value)}
                                     onKeyDown={e => e.key === 'Enter' && saveEdit()}
                                     className="h-8 font-black uppercase"
                                     autoFocus
                                   />
                                   <Button size="icon" className="h-8 w-8" onClick={saveEdit}><Check /></Button>
                                 </div>
                               ) : (
                                 <h4 className={cn("font-black tracking-tight uppercase italic leading-tight", task.completed && "line-through opacity-50")}>
                                   {task.text}
                                 </h4>
                               )}
                            </div>
                            <div className="flex items-center gap-2 mt-1">
                              <span className={cn("text-[9px] font-black uppercase tracking-widest", getRarityColor(task.rarity || 'Common'))}>
                                {task.rarity}
                              </span>
                              {task.category && (
                                <Badge variant="outline" className="text-[8px] uppercase font-black px-2 py-0 border-primary/20">
                                  {task.category}
                                </Badge>
                              )}
                              {task.isHardMode && (
                                <Badge className="text-[8px] uppercase font-black px-2 py-0 bg-orange-500/10 text-orange-500 border-orange-500/20">
                                  Hard
                                </Badge>
                              )}
                            </div>
                         </div>
                         <div className="flex items-center gap-1 opacity-0 group-hover/item:opacity-100 transition-opacity">
                           <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => startEditing(task)} disabled={task.completed}><Edit className="h-4 w-4" /></Button>
                           <Button variant="ghost" size="icon" onClick={() => onDeleteTask(task.id)} className="h-8 w-8 text-destructive"><Trash2 className="h-4 w-4" /></Button>
                         </div>
                      </div>
                    )}
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
