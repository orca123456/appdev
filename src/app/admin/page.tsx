import { StatsCards } from "@/components/admin/stats-cards";
import { RecentRentals } from "@/components/admin/recent-rentals";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Bike } from "lucide-react";
import { bikes } from "@/lib/data";

export default function AdminDashboardPage() {
  const availableBikes = bikes.filter(b => b.status === 'available').length;
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
        <p className="text-muted-foreground">
          An overview of your E-Ride operations.
        </p>
      </div>

      <StatsCards />

      <div className="grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3 space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Bike Fleet Status</CardTitle>
                    <CardDescription>A real-time overview of all bikes in the fleet.</CardDescription>
                </CardHeader>
                <CardContent className="grid md:grid-cols-3 gap-6">
                    <div className="flex items-center gap-4">
                        <div className="bg-primary/10 p-3 rounded-full">
                            <Bike className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Total Bikes</p>
                            <p className="text-2xl font-bold">{bikes.length}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="bg-green-500/10 p-3 rounded-full">
                            <Bike className="h-6 w-6 text-green-500" />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Available</p>
                            <p className="text-2xl font-bold">{availableBikes}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="bg-yellow-500/10 p-3 rounded-full">
                            <Bike className="h-6 w-6 text-yellow-500" />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">In Use</p>
                            <p className="text-2xl font-bold">{bikes.length - availableBikes}</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-2">
            <RecentRentals />
        </div>
      </div>
    </div>
  );
}
