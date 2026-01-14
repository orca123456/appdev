import { StatsCards } from "@/components/admin/stats-cards";
import { RecentRentals } from "@/components/admin/recent-rentals";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { GoogleMapWrapper } from "@/components/shared/google-map";

export default function AdminDashboardPage() {

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
        <p className="text-muted-foreground">
          An overview of your E-Ride operations.
        </p>
      </div>

      <StatsCards />

      <div className="grid gap-8 lg:grid-cols-2">
        <RecentRentals />
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Live Bike Locations</CardTitle>
            <CardDescription>
              A real-time overview of all bikes in the fleet.
            </CardDescription>
          </CardHeader>
          <CardContent className="h-96 w-full p-0">
            <GoogleMapWrapper />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
