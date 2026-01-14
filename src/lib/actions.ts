"use server";

import { optimizeStationPlacement, OptimizeStationPlacementOutput } from "@/ai/flows/optimize-station-placement";
import { z } from "zod";

const SuggestionResultSchema = z.object({
  suggestedLocations: z.array(z.string()),
  peakUsageHours: z.string(),
  abnormalRentalPatterns: z.string(),
});

type SuggestionResult = z.infer<typeof SuggestionResultSchema>;

export async function getOptimizationSuggestions(): Promise<{ data: SuggestionResult | null, error: string | null }> {
  try {
    // In a real app, this data would come from a comprehensive query to the Firestore database.
    // For this simulation, we are providing a summary that represents the kind of data available.
    const rentalHistoryData = `
      - 5,200 rentals in the last 30 days.
      - High demand from SM City Davao (Lat: 7.0722, Lng: 125.6131) and Abreeza Mall (Lat: 7.0891, Lng: 125.6101).
      - Peak rental times: 7-9 AM, 5-7 PM on weekdays. 11 AM - 8 PM on weekends.
      - Average rental duration: 45 minutes.
      - Common routes: SM City to Downtown, Abreeza to Gaisano Mall.
      - Frequent user drop-offs noted near People's Park (Lat: 7.0675, Lng: 125.6094) despite no station being present.
    `;
    const davaoCityMapData = `
      - Points of Interest: Major Malls (SM City, Abreeza, Gaisano), Parks (People's Park, Rizal Park), Universities (Ateneo de Davao).
      - Traffic Patterns: Heavy congestion along J.P. Laurel Avenue and Quimpo Boulevard during rush hour.
      - Existing Stations: SM City Davao, Abreeza Mall, Gaisano Mall.
      - Restricted Areas: Port area, Airport runway vicinity.
    `;

    const result: OptimizeStationPlacementOutput = await optimizeStationPlacement({
      rentalHistoryData,
      davaoCityMapData
    });

    const parsedResult = SuggestionResultSchema.safeParse(result);

    if (!parsedResult.success) {
      console.error("AI output validation error:", parsedResult.error);
      return { data: null, error: "Received an invalid format from the AI." };
    }

    return { data: parsedResult.data, error: null };
  } catch (e) {
    console.error(e);
    return { data: null, error: "An unexpected error occurred while generating suggestions." };
  }
}
