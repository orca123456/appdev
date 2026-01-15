'use client';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useCollection } from "@/firebase";
import type { Rental, User } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Skeleton } from "../ui/skeleton";
import { Button } from "../ui/button";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const getAvatar = (userId: string) => {
    switch(userId) {
        case 'USR-001': return PlaceHolderImages.find((img) => img.id === 'avatar-1');
        case 'USR-002': return PlaceHolderImages.find((img) => img.id === 'avatar-2');
        case 'USR-004': return PlaceHolderImages.find((img) => img.id === 'avatar-4');
        default: return null;
    }
}

const getInitials = (name: string) => {
    if (!name) return '??';
    return name.split(' ').map(n => n[0]).join('');
}


export function RecentRentals() {
    const { data: rentals, loading: rentalsLoading } = useCollection<Rental>('rentals');
    const { data: users, loading: usersLoading } = useCollection<User>('users');
    const recentRentals = rentals ? [...rentals].sort((a, b) => b.startTime.toMillis() - a.startTime.toMillis()).slice(0, 4) : [];

  return (
    <Card>
      <CardHeader className="flex flex-row items-center">
        <div className="grid gap-2">
            <CardTitle className="font-headline">Recent Rentals</CardTitle>
            <CardDescription>
            An overview of the latest rental activities.
            </CardDescription>
        </div>
        <Button asChild size="sm" className="ml-auto gap-1">
            <Link href="/admin/rentals">
                View All
                <ArrowUpRight className="h-4 w-4" />
            </Link>
        </Button>
      </CardHeader>
      <CardContent className="grid gap-6">
        {(rentalsLoading || usersLoading) && Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4">
              <Skeleton className="h-9 w-9 rounded-full" />
              <div className="grid gap-1 flex-1">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-3 w-32" />
              </div>
              <Skeleton className="h-6 w-16 rounded-full" />
          </div>
        ))}
        {!rentalsLoading && !usersLoading && recentRentals.map(rental => {
            const user = users?.find(u => u.id === rental.userId);
            if (!user) return null;

            const avatar = getAvatar(user.userId);

            return (
                <div key={rental.id} className="flex items-center gap-4">
                    <Avatar className="hidden h-9 w-9 sm:flex">
                        {avatar && <AvatarImage src={avatar.imageUrl} alt={user.fullName} data-ai-hint={avatar.imageHint} />}
                        <AvatarFallback>{getInitials(user.fullName)}</AvatarFallback>
                    </Avatar>
                    <div className="grid gap-1">
                        <p className="text-sm font-medium leading-none">{user.fullName}</p>
                        <p className="text-sm text-muted-foreground">
                        Bike {rental.bikeId} - ₱{rental.totalCost.toFixed(2)}
                        </p>
                    </div>
                    <div className="ml-auto font-medium">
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
                    </div>
                </div>
            )
        })}
         {!rentalsLoading && recentRentals.length === 0 && (
          <p className="text-sm text-muted-foreground text-center">No rental activity yet.</p>
        )}
      </CardContent>
    </Card>
  )
}
