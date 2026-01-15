'use client';

import React, { useState } from 'react';
import { GoogleMapWrapper } from '@/components/shared/google-map';
import { ActiveRentalCard } from '@/components/client/active-rental-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bike, Wallet, Zap, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useCollection, useDoc, useFirestore, useUser } from '@/firebase';
import type { Bike as BikeType, Rental, User } from '@/lib/data';
import { doc, serverTimestamp, updateDoc, addDoc, collection, Timestamp } from 'firebase/firestore';

export default function ClientDashboard() {
  const { user: authUser } = useUser();
  const { data: userData, loading: userLoading } = useDoc<User>('users', authUser?.uid ?? 'null');
  const { data: bikes, loading: bikesLoading } = useCollection<BikeType>('bikes');
  const firestore = useFirestore();

  const [selectedBike, setSelectedBike] = useState<BikeType | null>(null);
  const { toast } = useToast();

  const isRenting = !!userData?.activeRental;
  const activeRentalBikeId = userData?.activeRental;
  const activeBike = bikes?.find(b => b.id === activeRentalBikeId);


  const handleSelectBike = (bikeId: string) => {
    if (isRenting) return;
    const bike = bikes?.find(b => b.id === bikeId);
    if (bike && bike.status === 'available') {
      setSelectedBike(bike);
    }
  };

  const handleStartRental = async () => {
    if (selectedBike && authUser && userData && firestore && !isRenting) {
      // 1. Create a new rental document
      const rentalData: Omit<Rental, 'id' | 'rentalId'> = {
        userId: authUser.uid,
        bikeId: selectedBike.id!,
        startTime: serverTimestamp(),
        rentalDurationHours: 0,
        totalCost: 0,
        paymentStatus: 'unpaid',
      };
      const rentalRef = await addDoc(collection(firestore, 'rentals'), rentalData);

      // 2. Update the bike's status
      const bikeRef = doc(firestore, 'bikes', selectedBike.id!);
      await updateDoc(bikeRef, {
        status: 'rented',
        currentUser: authUser.uid,
      });

      // 3. Update the user's activeRental
      const userRef = doc(firestore, 'users', authUser.uid);
      await updateDoc(userRef, {
        activeRental: selectedBike.id,
      });

      setSelectedBike(null);
      toast({
        title: "Rental Started",
        description: `You are now renting bike ${selectedBike.id}. Ride safe!`,
      });
    }
  };

  const handleEndRental = async () => {
    if (authUser && firestore && activeBike) {
        // Find the active rental
        const activeRentalQuery = (await import('firebase/firestore')).query;
        const where = (await import('firebase/firestore')).where;
        const getDocs = (await import('firebase/firestore')).getDocs;
        
        const rentalsRef = collection(firestore, 'rentals');
        const q = activeRentalQuery(rentalsRef, where("bikeId", "==", activeBike.id), where("paymentStatus", "==", "unpaid"));
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
            toast({ variant: 'destructive', title: 'Error', description: 'Could not find active rental record.' });
            // As a fallback, clear user's rental status
            const userRef = doc(firestore, 'users', authUser.uid);
            await updateDoc(userRef, { activeRental: null });
            return;
        }

        const rentalDoc = querySnapshot.docs[0];
        const rentalData = rentalDoc.data() as Rental;
        
        // Calculate cost
        const startTime = (rentalData.startTime as Timestamp).toDate();
        const endTime = new Date();
        const durationHours = (endTime.getTime() - startTime.getTime()) / (1000 * 60 * 60);
        const cost = 120 + Math.max(0, Math.ceil(durationHours - 1)) * 50;

        // 1. Update rental document
        await updateDoc(rentalDoc.ref, {
            paymentStatus: 'paid', // Assuming auto-payment from wallet
            totalCost: cost,
            rentalDurationHours: durationHours
        });

        // 2. Update bike status
        const bikeRef = doc(firestore, 'bikes', activeBike.id!);
        await updateDoc(bikeRef, {
            status: 'available',
            currentUser: null,
        });

        // 3. Update user's wallet and active rental
        const userRef = doc(firestore, 'users', authUser.uid);
        const newBalance = (userData?.walletBalance ?? 0) - cost;
        await updateDoc(userRef, {
            activeRental: null,
            walletBalance: newBalance < 0 ? 0 : newBalance,
        });
        
        toast({
            title: "Rental Ended",
            description: `Your ride cost ₱${cost.toFixed(2)}. Your new balance is ₱${newBalance.toFixed(2)}.`,
        });
    }
  };

  return (
    <div className="relative flex-1">
      <GoogleMapWrapper onMarkerClick={handleSelectBike} showMarkers={!isRenting} bikes={bikes ?? []} />

      {isRenting && activeBike && (
        <ActiveRentalCard onEndRental={handleEndRental} bike={activeBike}/>
      )}

      {!isRenting && selectedBike && (
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
          <Card className="max-w-md mx-auto shadow-2xl animate-in slide-in-from-bottom-10 duration-500">
            <CardHeader>
              <CardTitle className="font-headline flex items-center justify-between">
                <span>Bike {selectedBike.id}</span>
                <Button variant="ghost" size="icon" onClick={() => setSelectedBike(null)}>
                  <X className="h-4 w-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-around text-center">
                <div className="flex flex-col items-center gap-1">
                  <Zap className="h-6 w-6 text-primary" />
                  <span className="font-bold">{selectedBike.batteryLevel}%</span>
                  <span className="text-xs text-muted-foreground">Battery</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Bike className="h-6 w-6 text-primary" />
                  <span className="font-bold">{selectedBike.stationName}</span>
                  <span className="text-xs text-muted-foreground">Location</span>
                </div>
                 <div className="flex flex-col items-center gap-1">
                  <Wallet className="h-6 w-6 text-primary" />
                  <span className="font-bold">₱120</span>
                  <span className="text-xs text-muted-foreground">First Hour</span>
                </div>
              </div>
              <Button size="lg" className="w-full font-bold" onClick={handleStartRental} disabled={userLoading}>
                {userLoading ? "Loading..." : "Start Ride"}
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
