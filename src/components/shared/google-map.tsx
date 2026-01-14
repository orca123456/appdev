'use client';

import React from 'react';
import { GoogleMap, useJsApiLoader, MarkerF } from '@react-google-maps/api';
import { bikes } from '@/lib/data';
import { Skeleton } from '../ui/skeleton';

const containerStyle = {
  width: '100%',
  height: '100%',
};

// Center of Davao City
const center = {
  lat: 7.0722,
  lng: 125.6131
};

const mapOptions = {
    disableDefaultUI: true,
    zoomControl: true,
    styles: [
        {
          "featureType": "poi.business",
          "stylers": [ { "visibility": "off" } ]
        },
        {
          "featureType": "poi.park",
          "elementType": "labels.text",
          "stylers": [ { "visibility": "off" } ]
        },
        {
            "featureType": "road",
            "elementType": "labels",
            "stylers": [ { "visibility": "off" } ]
        },
        {
            "featureType": "transit",
            "stylers": [ { "visibility": "off" } ]
        },
    ]
};

const bikeMarkers = bikes
    .filter(bike => bike.status === 'available')
    .map(bike => ({
        id: bike.id,
        battery: bike.batteryLevel,
        position: bike.location,
    }));

type GoogleMapWrapperProps = {
  onMarkerClick?: (bike: { id: string; battery: number }) => void;
  showMarkers?: boolean;
};

export function GoogleMapWrapper({ onMarkerClick, showMarkers = true }: GoogleMapWrapperProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "";
  const { isLoaded, loadError } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: apiKey,
  });

  if (loadError || !apiKey) {
    return (
        <div className="w-full h-full flex items-center justify-center bg-muted text-muted-foreground p-4 text-center">
            <div>
                <p className="font-semibold">Could not load map.</p>
                <p className="text-sm">Please ensure you have a valid Google Maps API key in your <code>.env</code> file.</p>
            </div>
        </div>
    );
  }

  if (!isLoaded) {
    return <Skeleton className="w-full h-full" />;
  }

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={14}
      options={mapOptions}
    >
        {showMarkers && bikeMarkers.map((bike) => (
            <MarkerF
            key={bike.id}
            position={bike.position}
            onClick={() => onMarkerClick?.(bike)}
            icon={{
                path: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z',
                fillColor: 'hsl(var(--primary))',
                fillOpacity: 1,
                strokeWeight: 0,
                scale: 1.5,
                anchor: new google.maps.Point(12, 24),
            }}
            />
      ))}
    </GoogleMap>
  );
}
