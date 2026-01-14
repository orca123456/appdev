import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { rentals, users } from "@/lib/data"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const getAvatar = (userId: string) => {
    switch(userId) {
        case 'USR-001': return PlaceHolderImages.find((img) => img.id === 'avatar-1');
        case 'USR-002': return PlaceHolderImages.find((img) => img.id === 'avatar-2');
        case 'USR-004': return PlaceHolderImages.find((img) => img.id === 'avatar-4');
        default: return null;
    }
}

const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('');
}


export function RecentRentals() {
    const recentRentals = rentals.slice(0, 4);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Recent Rentals</CardTitle>
        <CardDescription>
          An overview of the latest rental activities.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        {recentRentals.map(rental => {
            const user = users.find(u => u.userId === rental.userId);
            if (!user) return null;

            const avatar = getAvatar(user.userId);

            return (
                <div key={rental.rentalId} className="flex items-center gap-4">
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
      </CardContent>
    </Card>
  )
}
