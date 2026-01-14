'use client';

import React from 'react';
import Image from 'next/image';

type GoogleMapWrapperProps = {
  onMarkerClick?: (bike: { id: string; battery: number }) => void;
  showMarkers?: boolean;
};

export function GoogleMapWrapper({ onMarkerClick, showMarkers = true }: GoogleMapWrapperProps) {
  
  return (
    <div className="relative w-full h-full">
      <Image
        src="/davao-map.jpg"
        alt="A detailed, stylized map of the Davao region."
        data-ai-hint="stylized Davao map"
        fill
        objectFit="cover"
        priority
      />
      {/* Note: Markers will not be displayed on a static image. 
          This is a placeholder for future interactive map implementation. */}
    </div>
  );
}
