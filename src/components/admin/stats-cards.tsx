import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PlayCircle, Zap, AlertTriangle } from "lucide-react"

export function StatsCards() {
    const stats = [
        { title: "Active Rentals", value: "1", icon: PlayCircle },
        { title: "Available Bikes", value: "3", icon: Zap, "subtext": "60% utilization" },
        { title: "Issues Reported", value: "1", icon: AlertTriangle, "subtext": "1 new issue" },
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
