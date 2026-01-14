import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPlaceholder } from "@/components/shared/map-placeholder";

export default function AdminMapPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Live Fleet Map</h1>
        <p className="text-muted-foreground">
          Real-time GPS locations of all bikes in your fleet.
        </p>
      </div>
      <Card>
        <CardContent className="h-[70vh] w-full p-0 mt-6">
          <MapPlaceholder />
        </CardContent>
      </Card>
    </div>
  );
}
