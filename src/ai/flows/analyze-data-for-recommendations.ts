'use server';
/**
 * @fileOverview AXIOM.AI data analysis flow for generating tailored recommendations for sustaining celestial environments.
 *
 * - analyzeDataForRecommendations - A function that takes celestial environment data as input and returns tailored recommendations.
 * - AnalyzeDataForRecommendationsInput - The input type for the analyzeDataForRecommendations function.
 * - AnalyzeDataForRecommendationsOutput - The return type for the analyzeDataForRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeDataForRecommendationsInputSchema = z.object({
  environmentData: z.string().describe('Collected data about the celestial environment, including atmospheric composition, temperature, and biodiversity.'),
});
export type AnalyzeDataForRecommendationsInput = z.infer<typeof AnalyzeDataForRecommendationsInputSchema>;

const AnalyzeDataForRecommendationsOutputSchema = z.object({
  recommendations: z.string().describe('Tailored recommendations for sustaining the celestial environment based on the provided data.'),
});
export type AnalyzeDataForRecommendationsOutput = z.infer<typeof AnalyzeDataForRecommendationsOutputSchema>;

export async function analyzeDataForRecommendations(input: AnalyzeDataForRecommendationsInput): Promise<AnalyzeDataForRecommendationsOutput> {
  return analyzeDataForRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeDataForRecommendationsPrompt',
  input: {schema: AnalyzeDataForRecommendationsInputSchema},
  output: {schema: AnalyzeDataForRecommendationsOutputSchema},
  prompt: `You are AXIOM.AI, an expert in sustaining celestial environments. Analyze the following data and provide tailored recommendations for maintaining its ecological balance.

Data: {{{environmentData}}}

Recommendations:`,
});

const analyzeDataForRecommendationsFlow = ai.defineFlow(
  {
    name: 'analyzeDataForRecommendationsFlow',
    inputSchema: AnalyzeDataForRecommendationsInputSchema,
    outputSchema: AnalyzeDataForRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
