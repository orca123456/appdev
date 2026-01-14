import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Wrench, LocateFixed } from "lucide-react"
import { bikes } from "@/lib/data"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export function BikesTable() {

  const getStatusVariant = (status: Bike['status']): 'default' | 'secondary' | 'destructive' | 'outline' => {
    switch (status) {
      case 'available':
        return 'default';
      case 'rented':
        return 'secondary';
      case 'locked':
        return 'destructive';
      case 'maintenance':
        return 'outline';
      default:
        return 'secondary';
    }
  }

  const getStatusColor = (status: Bike['status']): string => {
    switch (status) {
      case 'available':
        return 'bg-green-500/20 text-green-700 border-green-500/20 dark:text-green-400';
      case 'rented':
        return 'bg-blue-500/20 text-blue-700 border-blue-500/20 dark:text-blue-400';
      case 'locked':
        return 'bg-red-500/20 text-red-700 border-red-500/20 dark:text-red-400';
      case 'maintenance':
        return 'bg-yellow-500/20 text-yellow-700 border-yellow-500/20 dark:text-yellow-400';
      default:
        return '';
    }
  }


  return (
    <Card>
        <CardHeader>
            <CardTitle className="font-headline">Bike Fleet</CardTitle>
            <CardDescription>A list of all bikes in the system.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Bike ID</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Battery</TableHead>
                    <TableHead>Current User</TableHead>
                    <TableHead>Station</TableHead>
                    <TableHead className="text-center">Manual Lock</TableHead>
                    <TableHead>
                        <span className="sr-only">Actions</span>
                    </TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {bikes.map(bike => (
                    <TableRow key={bike.id}>
                        <TableCell className="font-medium">{bike.id}</TableCell>
                        <TableCell>
                            <Badge variant="outline" className={cn("capitalize", getStatusColor(bike.status))}>
                                {bike.status}
                            </Badge>
                        </TableCell>
                        <TableCell>{bike.batteryLevel}%</TableCell>
                        <TableCell>{bike.currentUser || "N/A"}</TableCell>
                        <TableCell>{bike.stationName}</TableCell>
                        <TableCell className="text-center">
                            <div className="flex items-center justify-center space-x-2">
                                <Switch id={`lock-${bike.id}`} checked={bike.status === 'locked'} aria-label="Manual Lock"/>
                            </div>
                        </TableCell>
                        <TableCell>
                            <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button aria-haspopup="true" size="icon" variant="ghost">
                                <MoreHorizontal className="h-4 w-4" />
                                <span className="sr-only">Toggle menu</span>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <DropdownMenuItem>
                                    <LocateFixed className="mr-2 h-4 w-4" />
                                    Locate on Map
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                    <Wrench className="mr-2 h-4 w-4" />
                                    Set Maintenance
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                            </DropdownMenu>
                        </TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
        </CardContent>
    </Card>
  )
}
