'use server';
/**
 * @fileOverview A waste classification AI agent.
 *
 * - classifyWaste - A function that handles the waste classification process.
 * - ClassifyWasteInput - The input type for the classifyWaste function.
 * - ClassifyWasteOutput - The return type for the classifyWaste function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ClassifyWasteInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a waste item, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ClassifyWasteInput = z.infer<typeof ClassifyWasteInputSchema>;

const ClassifyWasteOutputSchema = z.object({
    isRecyclable: z.boolean().describe('Whether or not the item is recyclable.'),
    material: z.string().describe('The material of the item (e.g., Plastic, Glass, Paper, Metal, Organic, E-Waste).'),
    recyclingInstructions: z.string().describe('Specific instructions on how to recycle the item in Malaysia.'),
    nearestCollectionPoint: z.string().describe('The address of the nearest recycling collection point based on user location (simulated).'),
});
export type ClassifyWasteOutput = z.infer<typeof ClassifyWasteOutputSchema>;

export async function classifyWaste(input: ClassifyWasteInput): Promise<ClassifyWasteOutput> {
  return classifyWasteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'classifyWastePrompt',
  input: {schema: ClassifyWasteInputSchema},
  output: {schema: ClassifyWasteOutputSchema},
  prompt: `You are an expert in Malaysian waste management and recycling.
  
  Analyze the image of the waste item provided.
  
  Identify the material and determine if it is recyclable according to Malaysian standards.
  Provide clear, concise recycling instructions. 
  
  For the nearest collection point, provide a fictional but realistic-sounding Malaysian address.

Photo: {{media url=photoDataUri}}`,
});

const classifyWasteFlow = ai.defineFlow(
  {
    name: 'classifyWasteFlow',
    inputSchema: ClassifyWasteInputSchema,
    outputSchema: ClassifyWasteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
