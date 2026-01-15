'use client';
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
import { MoreHorizontal, Wrench, LocateFixed, ToggleLeft, ToggleRight, Sparkles } from "lucide-react"
import type { Bike } from "@/lib/data"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"
import { useCollection, useFirestore } from "@/firebase"
import { doc, updateDoc } from "firebase/firestore"
import { Skeleton } from "../ui/skeleton"
import { seedBikeData } from "@/lib/seed"
import { useToast } from "@/hooks/use-toast"

export function BikesTable() {
  const { data: bikes, loading } = useCollection<Bike>('bikes');
  const firestore = useFirestore();
  const { toast } = useToast();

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

  const handleLockToggle = async (bike: Bike) => {
    if (!firestore || !bike.id) return;
    const bikeRef = doc(firestore, 'bikes', bike.id);
    const newStatus = bike.status === 'locked' ? 'available' : 'locked';
    await updateDoc(bikeRef, { status: newStatus });
  }

  const handleMaintenanceToggle = async (bike: Bike) => {
    if (!firestore || !bike.id) return;
    const bikeRef = doc(firestore, 'bikes', bike.id);
    const newStatus = bike.status === 'maintenance' ? 'available' : 'maintenance';
    await updateDoc(bikeRef, { status: newStatus });
  }
  
  const handleSeedData = async () => {
    try {
      await seedBikeData(firestore);
      toast({
        title: "Success!",
        description: "Sample bike data has been added to your database.",
      });
    } catch (error) {
      console.error("Error seeding data: ", error);
      toast({
        variant: "destructive",
        title: "Seeding Failed",
        description: "Could not add sample data. Check the console for errors.",
      });
    }
  };

  return (
    <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="font-headline">Bike Fleet</CardTitle>
              <CardDescription>A list of all bikes in the system.</CardDescription>
            </div>
            { !loading && bikes?.length === 0 && (
                <Button onClick={handleSeedData} variant="outline">
                    <Sparkles className="mr-2 h-4 w-4" />
                    Seed Sample Bikes
                </Button>
            )}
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
                {loading && Array.from({length: 5}).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                    <TableCell><Skeleton className="h-6 w-24 rounded-full" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-12" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                    <TableCell className="text-center"><Skeleton className="h-6 w-11 rounded-full mx-auto" /></TableCell>
                    <TableCell><Skeleton className="h-8 w-8 rounded-md" /></TableCell>
                  </TableRow>
                ))}
                {!loading && bikes?.map(bike => (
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
                                <Switch id={`lock-${bike.id}`} checked={bike.status === 'locked'} onCheckedChange={() => handleLockToggle(bike)} aria-label="Manual Lock" disabled={bike.status === 'rented' || bike.status === 'maintenance'} />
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
                                <DropdownMenuItem onClick={() => handleMaintenanceToggle(bike)}>
                                    {bike.status === 'maintenance' ? (
                                      <>
                                        <ToggleRight className="mr-2 h-4 w-4" />
                                        <span>Set as Available</span>
                                      </>
                                    ) : (
                                      <>
                                        <Wrench className="mr-2 h-4 w-4" />
                                        <span>Set Maintenance</span>
                                      </>
                                    )}
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                            </DropdownMenu>
                        </TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
            {!loading && bikes?.length === 0 && (
              <div className="p-8 text-center text-sm text-muted-foreground">
                <p>No bikes found in the fleet.</p>
                <p>Click the "Seed Sample Bikes" button to get started.</p>
              </div>
            )}
        </CardContent>
    </Card>
  )
}
