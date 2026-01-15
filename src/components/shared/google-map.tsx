'use client';

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Bike } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Bike as BikeType } from '@/lib/data';

type GoogleMapWrapperProps = {
  onMarkerClick?: (bikeId: string) => void;
  showMarkers?: boolean;
  bikes: BikeType[];
};

export function GoogleMapWrapper({ onMarkerClick, showMarkers = true, bikes }: GoogleMapWrapperProps) {
  const mapImage = PlaceHolderImages.find(img => img.id === 'map-davao');
  
  // These are approximate pixel coordinates for the map image.
  // In a real app, you'd convert lat/lng to pixel coords.
  const bikePositions: { [key: string]: { top: string, left: string }} = {
      "ERD-001": { top: '45%', left: '55%' },
      "ERD-002": { top: '50%', left: '60%' },
      "ERD-003": { top: '30%', left: '40%' },
      "ERD-004": { top: '35%', left: '45%' },
      "ERD-005": { top: '60%', left: '20%' },
      "ERD-006": { top: '65%', left: '25%' },
  };

  return (
    <div className="relative w-full h-full">
      {mapImage ? (
        <Image
          src={mapImage.imageUrl}
          alt={mapImage.description}
          data-ai-hint={mapImage.imageHint}
          fill
          style={{ objectFit: 'cover' }}
          priority
        />
      ) : (
        <div className="w-full h-full bg-muted flex items-center justify-center">
            <p className="text-muted-foreground">Map image not available.</p>
        </div>
      )}
      
      {showMarkers && bikes && bikes.map(bike => {
        const position = bikePositions[bike.id];
        if (!position) return null;
        
        return (
            <button
                key={bike.id}
                onClick={() => onMarkerClick && onMarkerClick(bike.id)}
                className={cn(
                    "absolute -translate-x-1/2 -translate-y-1/2 p-1.5 rounded-full transition-transform hover:scale-110",
                    bike.status === 'available' && 'bg-primary/80 shadow-lg',
                    bike.status === 'rented' && 'bg-secondary/80',
                    bike.status === 'locked' && 'bg-destructive/80',
                    bike.status === 'maintenance' && 'bg-yellow-500/80',
                )}
                style={{ top: position.top, left: position.left }}
                aria-label={`Select bike ${bike.id}`}
            >
                <Bike className="h-5 w-5 text-white" />
            </button>
        )
      })}
    </div>
  );
}
