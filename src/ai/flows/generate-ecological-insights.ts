'use server';

/**
 * @fileOverview AI-driven ecological insights and recommendations for maintaining balance within planetary systems.
 *
 * - generateEcologicalInsights - A function that generates ecological insights.
 * - GenerateEcologicalInsightsInput - The input type for the generateEcologicalInsights function.
 * - GenerateEcologicalInsightsOutput - The return type for the generateEcologicalInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateEcologicalInsightsInputSchema = z.object({
  planetaryData: z.string().describe('Data about the planetary system including atmospheric composition, temperature, and biodiversity.'),
});
export type GenerateEcologicalInsightsInput = z.infer<typeof GenerateEcologicalInsightsInputSchema>;

const GenerateEcologicalInsightsOutputSchema = z.object({
  insights: z.string().describe('Ecological insights and recommendations for maintaining balance within the planetary system.'),
});
export type GenerateEcologicalInsightsOutput = z.infer<typeof GenerateEcologicalInsightsOutputSchema>;

export async function generateEcologicalInsights(input: GenerateEcologicalInsightsInput): Promise<GenerateEcologicalInsightsOutput> {
  return generateEcologicalInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateEcologicalInsightsPrompt',
  input: {schema: GenerateEcologicalInsightsInputSchema},
  output: {schema: GenerateEcologicalInsightsOutputSchema},
  prompt: `You are AXIOM.AI, an AI assistant that provides ecological insights and recommendations for maintaining balance within planetary systems.
  Analyze the following planetary data and provide insights and recommendations.
  Planetary Data: {{{planetaryData}}}
  `,
});

const generateEcologicalInsightsFlow = ai.defineFlow(
  {
    name: 'generateEcologicalInsightsFlow',
    inputSchema: GenerateEcologicalInsightsInputSchema,
    outputSchema: GenerateEcologicalInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
