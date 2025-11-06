'use server';
/**
 * @fileOverview An AI flow for analyzing project tasks within the AIPMS.
 *
 * - analyzeProjectTask - A function that takes a task description and returns an AI-driven analysis.
 * - AnalyzeProjectTaskInput - The input type for the analyzeProjectTask function.
 * - AnalyzeProjectTaskOutput - The return type for the analyzeProjectTask function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AnalyzeProjectTaskInputSchema = z.object({
  taskDescription: z.string().describe('A description of the project task to be analyzed.'),
});
export type AnalyzeProjectTaskInput = z.infer<typeof AnalyzeProjectTaskInputSchema>;

const AnalyzeProjectTaskOutputSchema = z.object({
  complexity: z.enum(['Low', 'Medium', 'High']).describe('The estimated complexity of the task.'),
  skillSets: z.array(z.string()).describe('A list of skills required to complete the task.'),
  actionPlan: z.array(z.string()).describe('A brief, 3-point action plan to get started on the task.'),
});
export type AnalyzeProjectTaskOutput = z.infer<typeof AnalyzeProjectTaskOutputSchema>;

export async function analyzeProjectTask(input: AnalyzeProjectTaskInput): Promise<AnalyzeProjectTaskOutput> {
  return analyzeProjectTaskFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeProjectTaskPrompt',
  input: { schema: AnalyzeProjectTaskInputSchema },
  output: { schema: AnalyzeProjectTaskOutputSchema },
  prompt: `As the AI Project Manager (AIPMS), analyze the following task description for the 'Galaxy Ecocycle App' under the NTT initiative. Provide a suggested complexity (Low, Medium, High), required skill sets, and a brief 3-point action plan.

Task: {{{taskDescription}}}
`,
});

const analyzeProjectTaskFlow = ai.defineFlow(
  {
    name: 'analyzeProjectTaskFlow',
    inputSchema: AnalyzeProjectTaskInputSchema,
    outputSchema: AnalyzeProjectTaskOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
