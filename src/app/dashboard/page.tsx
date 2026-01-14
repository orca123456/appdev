'use client';

import React, { useState } from 'react';
import { MapPlaceholder } from '@/components/shared/map-placeholder';
import { ActiveRentalCard } from '@/components/client/active-rental-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bike, Wallet, Zap } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function ClientDashboard() {
  const [isRenting, setIsRenting] = useState(false);
  const [selectedBike, setSelectedBike] = useState<{ id: string; battery: number } | null>(null);
  const { toast } = useToast();

  const handleSelectBike = (bike: { id: string; battery: number }) => {
    setSelectedBike(bike);
  };

  const handleStartRental = () => {
    if (selectedBike) {
      setIsRenting(true);
      toast({
        title: "Rental Started",
        description: `You are now renting bike ${selectedBike.id}. Ride safe!`,
      });
    }
  };

  const handleEndRental = () => {
    setIsRenting(false);
    setSelectedBike(null);
    toast({
        title: "Rental Ended",
        description: "Your ride has been successfully completed and payment processed.",
      });
  };

  return (
    <div className="relative flex-1">
      <MapPlaceholder onMarkerClick={handleSelectBike} showMarkers={!isRenting} />

      {isRenting ? (
        <ActiveRentalCard onEndRental={handleEndRental} />
      ) : (
        selectedBike && (
          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
            <Card className="max-w-md mx-auto shadow-2xl animate-in slide-in-from-bottom-10 duration-500">
              <CardHeader>
                <CardTitle className="font-headline flex items-center justify-between">
                  <span>Bike {selectedBike.id}</span>
                  <Button variant="ghost" size="icon" onClick={() => setSelectedBike(null)}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-around text-center">
                  <div className="flex flex-col items-center gap-1">
                    <Zap className="h-6 w-6 text-primary" />
                    <span className="font-bold">{selectedBike.battery}%</span>
                    <span className="text-xs text-muted-foreground">Battery</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Bike className="h-6 w-6 text-primary" />
                    <span className="font-bold">2km</span>
                    <span className="text-xs text-muted-foreground">Distance</span>
                  </div>
                   <div className="flex flex-col items-center gap-1">
                    <Wallet className="h-6 w-6 text-primary" />
                    <span className="font-bold">₱120</span>
                    <span className="text-xs text-muted-foreground">First Hour</span>
                  </div>
                </div>
                <Button size="lg" className="w-full font-bold" onClick={handleStartRental}>
                  Start Ride
                </Button>
              </CardContent>
            </Card>
          </div>
        )
      )}
    </div>
  );
}
