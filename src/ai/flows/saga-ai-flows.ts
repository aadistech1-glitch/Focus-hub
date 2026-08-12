
'use server';

/**
 * @fileOverview AI flows for the EduFocus Saga dashboard.
 * - decomposeTaskFlow: Breaks a large task into smaller sub-tasks.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

// --- Task Decomposer ---

const DecomposeTaskInput = z.object({
  taskName: z.string(),
});

const DecomposeTaskOutput = z.object({
  subTasks: z.array(z.string()).length(5),
});

export async function decomposeTask(taskName: string) {
  const flow = ai.defineFlow(
    {
      name: 'decomposeTask',
      inputSchema: DecomposeTaskInput,
      outputSchema: DecomposeTaskOutput,
    },
    async (input) => {
      const { output } = await ai.generate({
        prompt: `You are the "Saga Architect" in a productivity RPG. 
        A hero has a daunting quest: "${input.taskName}".
        Break this quest down into exactly 5 specific, actionable, and bite-sized sub-tasks.
        Make them sound adventurous but practical.`,
        output: { schema: DecomposeTaskOutput },
      });
      return output!;
    }
  );
  return flow({ taskName });
}
