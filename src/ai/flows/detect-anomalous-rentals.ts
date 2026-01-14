'use server';
/**
 * @fileOverview Detects anomalous rental behavior using GenAI, such as unusually long rentals or rentals in restricted areas.
 *
 * - detectAnomalousRentals - A function that detects anomalous rental behavior.
 * - DetectAnomalousRentalsInput - The input type for the detectAnomalousRentals function.
 * - DetectAnomalousRentalsOutput - The return type for the detectAnomalousRentals function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectAnomalousRentalsInputSchema = z.object({
  rentalHistory: z.string().describe('Rental history data for a user.'),
  currentRentalDetails: z.string().describe('Details of the current rental, including location and duration.'),
});
export type DetectAnomalousRentalsInput = z.infer<typeof DetectAnomalousRentalsInputSchema>;

const DetectAnomalousRentalsOutputSchema = z.object({
  isAnomalous: z.boolean().describe('Whether the rental is considered anomalous.'),
  reason: z.string().describe('The reason why the rental is considered anomalous, if any.'),
});
export type DetectAnomalousRentalsOutput = z.infer<typeof DetectAnomalousRentalsOutputSchema>;

export async function detectAnomalousRentals(
  input: DetectAnomalousRentalsInput
): Promise<DetectAnomalousRentalsOutput> {
  return detectAnomalousRentalsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectAnomalousRentalsPrompt',
  input: {schema: DetectAnomalousRentalsInputSchema},
  output: {schema: DetectAnomalousRentalsOutputSchema},
  prompt: `You are an expert in detecting fraudulent or unusual rental behavior for e-bikes.

You are provided with the rental history of a user and the details of their current rental.

Analyze the provided data to determine if the current rental is anomalous. Consider factors such as unusually long rental duration, rental location in restricted areas, or any other suspicious patterns.

Rental History: {{{rentalHistory}}}
Current Rental Details: {{{currentRentalDetails}}}

Based on your analysis, determine if the rental is anomalous and provide a reason if it is.
`,
});

const detectAnomalousRentalsFlow = ai.defineFlow(
  {
    name: 'detectAnomalousRentalsFlow',
    inputSchema: DetectAnomalousRentalsInputSchema,
    outputSchema: DetectAnomalousRentalsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
