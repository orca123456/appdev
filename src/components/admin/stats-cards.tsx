import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bike, Zap, AlertTriangle, PlayCircle } from "lucide-react"

export function StatsCards() {
    const stats = [
        { title: "Total Bikes", value: "6", icon: Bike, change: "+2 this month" },
        { title: "Active Rentals", value: "1", icon: PlayCircle, change: " " },
        { title: "Available Bikes", value: "3", icon: Zap, change: "60% utilization" },
        { title: "Issues Reported", value: "1", icon: AlertTriangle, change: "1 new issue" },
    ]

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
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
                        <p className="text-xs text-muted-foreground">
                            {stat.change}
                        </p>
                    </CardContent>
                </Card>
            ))}
      </div>
    )
}
