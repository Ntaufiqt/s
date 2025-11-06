'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-data-for-recommendations.ts';
import '@/ai/flows/generate-ecological-insights.ts';
import '@/ai/flows/simulate-environmental-interventions.ts';
import '@/ai/flows/classify-waste-flow';
import '@/ai/flows/analyze-project-task';
