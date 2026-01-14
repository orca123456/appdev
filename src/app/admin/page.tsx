import { StatsCards } from "@/components/admin/stats-cards";
import { RecentRentals } from "@/components/admin/recent-rentals";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { MapPlaceholder } from "@/components/shared/map-placeholder";

export default function AdminDashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here&apos;s an overview of your E-Ride operations.
        </p>
      </div>

      <StatsCards />

      <div className="grid gap-8 lg:grid-cols-5">
        <Card className="lg:col-span-3">
            <CardHeader>
                <CardTitle className="font-headline">Live Bike Locations</CardTitle>
                <CardDescription>A real-time overview of all bikes in the fleet.</CardDescription>
            </CardHeader>
            <CardContent className="h-[400px] w-full p-0">
                <MapPlaceholder />
            </CardContent>
        </Card>
        <div className="lg:col-span-2">
            <RecentRentals />
        </div>
      </div>
    </div>
  );
}
