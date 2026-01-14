import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Bike, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';

const bikeMarkers = [
  { id: 'ERD-001', battery: 88, pos: { top: '55%', left: '48%' } },
  { id: 'ERD-003', battery: 95, pos: { top: '30%', left: '60%' } },
  { id: 'ERD-006', battery: 76, pos: { top: '75%', left: '30%' } },
];

const stationMarkers = [
    { name: 'Davao City', pos: { top: '58%', left: '51%' } },
    { name: 'Tagum', pos: { top: '33%', left: '63%' } },
    { name: 'Digos', pos: { top: '78%', left: '33%' } },
]

type MapPlaceholderProps = {
  onMarkerClick?: (bike: { id: string; battery: number }) => void;
  showMarkers?: boolean;
};

export function MapPlaceholder({ onMarkerClick, showMarkers = true }: MapPlaceholderProps) {
  const mapImage = PlaceHolderImages.find((img) => img.id === 'map-davao');

  return (
    <div className="w-full h-full relative overflow-hidden bg-muted">
      {mapImage ? (
        <Image
          src="https://images.unsplash.com/photo-1599381207936-f2d01157a5b3?w=1080"
          alt={mapImage.description}
          data-ai-hint={mapImage.imageHint}
          fill
          className="object-cover"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
            <p>Map could not be loaded.</p>
        </div>
      )}

      {/* Bike Markers */}
      {showMarkers && bikeMarkers.map((bike) => (
        <Button
          key={bike.id}
          variant="ghost"
          size="icon"
          className="absolute transform -translate-x-1/2 -translate-y-1/2 rounded-full h-10 w-10 bg-primary/80 backdrop-blur-sm shadow-lg hover:bg-primary"
          style={{ top: bike.pos.top, left: bike.pos.left }}
          onClick={() => onMarkerClick?.(bike)}
        >
          <Bike className="h-5 w-5 text-primary-foreground" />
        </Button>
      ))}

      {/* Station Markers */}
      {stationMarkers.map((station) => (
        <div 
          key={station.name}
          className="absolute transform -translate-x-1/2 -translate-y-full flex flex-col items-center"
          style={{ top: station.pos.top, left: station.pos.left }}
        >
          <div className="bg-accent text-accent-foreground text-xs font-bold px-2 py-1 rounded-md shadow-md mb-1">{station.name}</div>
          <MapPin className="h-6 w-6 text-accent fill-current drop-shadow-md" />
        </div>
      ))}
    </div>
  );
}
