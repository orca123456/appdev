'use server';

/**
 * @fileOverview An AI agent to suggest optimal locations for new e-bike stations based on rental data analysis.
 *
 * - optimizeStationPlacement - A function that handles the station placement optimization process.
 * - OptimizeStationPlacementInput - The input type for the optimizeStationPlacement function.
 * - OptimizeStationPlacementOutput - The return type for the optimizeStationPlacement function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeStationPlacementInputSchema = z.object({
  rentalHistoryData: z
    .string()
    .describe('Rental history data, including timestamps and location data.'),
  davaoCityMapData: z
    .string()
    .describe('Map data of Davao City, including points of interest and traffic patterns.'),
});
export type OptimizeStationPlacementInput = z.infer<
  typeof OptimizeStationPlacementInputSchema
>;

const OptimizeStationPlacementOutputSchema = z.object({
  suggestedLocations: z
    .array(z.string())
    .describe(
      'A list of suggested locations for new e-bike stations, with reasoning.'
    ),
  peakUsageHours: z.string().describe('Identified peak usage hours.'),
  abnormalRentalPatterns: z
    .string()
    .describe('Detected abnormal rental behavior and patterns.'),
});
export type OptimizeStationPlacementOutput = z.infer<
  typeof OptimizeStationPlacementOutputSchema
>;

export async function optimizeStationPlacement(
  input: OptimizeStationPlacementInput
): Promise<OptimizeStationPlacementOutput> {
  return optimizeStationPlacementFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizeStationPlacementPrompt',
  input: {schema: OptimizeStationPlacementInputSchema},
  output: {schema: OptimizeStationPlacementOutputSchema},
  prompt: `You are an expert in urban planning and transportation optimization, specializing in e-bike rental services.

You will analyze rental history data and Davao City map data to suggest optimal locations for new e-bike stations.

Identify peak usage hours and any abnormal rental behavior.

Rental History Data: {{{rentalHistoryData}}}
Davao City Map Data: {{{davaoCityMapData}}}

Output the suggested locations, peak usage hours, and abnormal rental patterns in a structured format.

Consider factors such as proximity to points of interest, traffic patterns, and existing station locations.`,
});

const optimizeStationPlacementFlow = ai.defineFlow(
  {
    name: 'optimizeStationPlacementFlow',
    inputSchema: OptimizeStationPlacementInputSchema,
    outputSchema: OptimizeStationPlacementOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
