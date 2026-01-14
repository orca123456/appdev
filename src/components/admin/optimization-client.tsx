'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getOptimizationSuggestions } from '@/lib/actions';
import { Loader2, Lightbulb, MapPin, AlertTriangle, Clock } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

type Suggestion = {
  suggestedLocations: string[];
  peakUsageHours: string;
  abnormalRentalPatterns: string;
} | null;

export function OptimizationClient() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [suggestion, setSuggestion] = useState<Suggestion>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    setSuggestion(null);
    const result = await getOptimizationSuggestions();
    if (result.error) {
      setError(result.error);
    } else {
      setSuggestion(result.data);
    }
    setLoading(false);
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Generate Suggestions</CardTitle>
          <CardDescription>
            Click the button to process the latest rental and map data. The AI will provide insights on where to expand your network next. This may take a few moments.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={handleGenerate} disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Lightbulb className="mr-2 h-4 w-4" />
                Suggest Optimal Locations
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {error && (
         <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {suggestion && (
        <div className="grid gap-8 md:grid-cols-2">
            <Card className="animate-in fade-in-50 duration-500">
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <MapPin className="h-6 w-6 text-primary"/>
                        <CardTitle className="font-headline">Suggested Locations</CardTitle>
                    </div>
                    <CardDescription>Top recommendations for new station placement based on demand and traffic analysis.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-3 list-disc pl-5">
                        {suggestion.suggestedLocations.map((loc, index) => (
                            <li key={index} className="text-sm">{loc}</li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
            <div className='space-y-8'>
                <Card className="animate-in fade-in-50 duration-700">
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <Clock className="h-6 w-6 text-primary"/>
                            <CardTitle className="font-headline">Peak Usage</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent>
                       <p className='text-sm'>{suggestion.peakUsageHours}</p>
                    </CardContent>
                </Card>
                 <Card className="animate-in fade-in-50 duration-1000">
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <AlertTriangle className="h-6 w-6 text-destructive"/>
                            <CardTitle className="font-headline">Abnormal Patterns</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent>
                       <p className='text-sm'>{suggestion.abnormalRentalPatterns}</p>
                    </CardContent>
                </Card>
            </div>
        </div>
      )}
    </div>
  );
}
