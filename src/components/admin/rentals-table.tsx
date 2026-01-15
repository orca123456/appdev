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
import { Button } from "@/components/ui/button"
import { MoreHorizontal } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useCollection } from "@/firebase"
import type { Rental, User } from "@/lib/data"
import { Skeleton } from "../ui/skeleton"
import { format } from 'date-fns';
import { cn } from "@/lib/utils";

export function RentalsTable() {
  const { data: rentals, loading: rentalsLoading } = useCollection<Rental>('rentals');
  const { data: users, loading: usersLoading } = useCollection<User>('users');

  const sortedRentals = rentals 
    ? [...rentals].sort((a, b) => b.startTime.toMillis() - a.startTime.toMillis()) 
    : [];

  const loading = rentalsLoading || usersLoading;

  return (
    <Card>
        <CardHeader>
            <CardTitle className="font-headline">All Rentals</CardTitle>
            <CardDescription>A list of all rental transactions in the system.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Bike ID</TableHead>
                    <TableHead>Start Time</TableHead>
                    <TableHead>Duration (Hrs)</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Cost</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {loading && Array.from({length: 5}).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-40" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-16" /></TableCell>
                    <TableCell><Skeleton className="h-6 w-20 rounded-full" /></TableCell>
                    <TableCell className="text-right"><Skeleton className="h-4 w-12 ml-auto" /></TableCell>
                  </TableRow>
                ))}
                {!loading && sortedRentals?.map(rental => {
                    const user = users?.find(u => u.id === rental.userId);
                    return (
                        <TableRow key={rental.id}>
                            <TableCell className="font-medium">{user?.fullName || rental.userId}</TableCell>
                            <TableCell>{rental.bikeId}</TableCell>
                            <TableCell>{format(rental.startTime.toDate(), 'PPp')}</TableCell>
                            <TableCell>{rental.rentalDurationHours.toFixed(2)}</TableCell>
                            <TableCell>
                               <Badge 
                                    className={cn("capitalize", 
                                        rental.paymentStatus === 'paid' 
                                        ? 'bg-orange-100 text-orange-800 border-orange-200' 
                                        : 'bg-red-100 text-red-800 border-red-200'
                                    )}
                                    variant="outline"
                                >
                                    {rental.paymentStatus}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-right">₱{rental.totalCost.toFixed(2)}</TableCell>
                        </TableRow>
                    )
                })}
                </TableBody>
            </Table>
            {!loading && sortedRentals?.length === 0 && (
                <p className="p-4 text-center text-sm text-muted-foreground">No rental history found.</p>
            )}
        </CardContent>
    </Card>
  )
}
