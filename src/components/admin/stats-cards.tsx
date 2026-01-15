'use client';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PlayCircle, Zap, AlertTriangle, Bike } from "lucide-react"
import { useCollection } from "@/firebase";
import type { Bike as BikeType } from "@/lib/data";

export function StatsCards() {
    const { data: bikes, loading } = useCollection<BikeType>('bikes');

    const activeRentals = bikes?.filter(b => b.status === 'rented').length ?? 0;
    const availableBikes = bikes?.filter(b => b.status === 'available').length ?? 0;
    const maintenanceBikes = bikes?.filter(b => b.status === 'maintenance').length ?? 0;
    const totalBikes = bikes?.length ?? 0;
    const utilization = totalBikes > 0 ? Math.round((activeRentals / totalBikes) * 100) : 0;

    const stats = [
        { title: "Active Rentals", value: loading ? '...' : activeRentals, icon: PlayCircle },
        { title: "Available Bikes", value: loading ? '...' : availableBikes, icon: Zap, subtext: `${utilization}% utilization` },
        { title: "Issues Reported", value: loading ? '...' : maintenanceBikes, icon: AlertTriangle, subtext: `${maintenanceBikes} bike(s) in maintenance` },
    ]

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {stats.map((stat) => (
                <Card key={stat.title}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            {stat.title}
                        </CardTitle>
                        <stat.icon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stat.value}</div>
                        {stat.subtext && <p className="text-xs text-muted-foreground">
                            {stat.subtext}
                        </p>}
                    </CardContent>
                </Card>
            ))}
      </div>
    )
}
