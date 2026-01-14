'use client';

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type GoogleMapWrapperProps = {
  onMarkerClick?: (bike: { id: string; battery: number }) => void;
  showMarkers?: boolean;
};

export function GoogleMapWrapper({ onMarkerClick, showMarkers = true }: GoogleMapWrapperProps) {
  const mapImage = PlaceHolderImages.find(img => img.id === 'map-davao');

  return (
    <div className="relative w-full h-full">
      {mapImage ? (
        <Image
          src={mapImage.imageUrl}
          alt={mapImage.description}
          data-ai-hint={mapImage.imageHint}
          fill
          objectFit="cover"
          priority
        />
      ) : (
        <div className="w-full h-full bg-muted flex items-center justify-center">
            <p className="text-muted-foreground">Map image not available.</p>
        </div>
      )}
      {/* Note: Markers will not be displayed on a static image. 
          This is a placeholder for future interactive map implementation. */}
    </div>
  );
}
