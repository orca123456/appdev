'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Timer, Wallet, MapPin } from 'lucide-react';

// Pricing constants
const FIRST_HOUR_COST = 120;
const SUCCEEDING_HOUR_COST = 50;

export function ActiveRentalCard({ onEndRental }: { onEndRental: () => void }) {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedSeconds(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  const calculateCost = (totalSeconds: number) => {
    if (totalSeconds <= 0) return 0;
    const hours = totalSeconds / 3600;
    if (hours <= 1) {
      return FIRST_HOUR_COST;
    }
    const succeedingHours = Math.ceil(hours - 1);
    return FIRST_HOUR_COST + succeedingHours * SUCCEEDING_HOUR_COST;
  };

  const formattedTime = formatTime(elapsedSeconds);
  const currentCost = calculateCost(elapsedSeconds);

  return (
    <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
      <Card className="max-w-md mx-auto shadow-2xl animate-in slide-in-from-bottom-10 duration-500">
        <CardHeader>
          <CardTitle className="font-headline text-center">Your Ride is in Progress</CardTitle>
          <CardDescription className="text-center">Bike ERD-001</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-around text-center p-4 bg-muted rounded-lg">
            <div className="flex flex-col items-center gap-1">
              <Timer className="h-6 w-6 text-primary" />
              <span className="font-mono text-2xl font-bold">{formattedTime}</span>
              <span className="text-xs text-muted-foreground">Duration</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Wallet className="h-6 w-6 text-primary" />
              <span className="font-mono text-2xl font-bold">₱{currentCost.toFixed(2)}</span>
              <span className="text-xs text-muted-foreground">Current Cost</span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline" className="w-full">
                <MapPin className="mr-2 h-4 w-4" />
                Find Parking Bay
            </Button>
            <Button className="w-full font-bold" onClick={onEndRental}>
                End Ride
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
