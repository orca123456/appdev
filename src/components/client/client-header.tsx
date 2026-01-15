'use client';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Logo } from "@/components/shared/logo";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { LifeBuoy, LogOut, User as UserIcon, Wallet } from "lucide-react";
import Link from "next/link";
import { useAuth, useDoc, useUser } from "@/firebase";
import type { User } from "@/lib/data";
import { Skeleton } from "../ui/skeleton";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";

export function ClientHeader() {
  const { user: authUser, loading: authLoading } = useUser();
  const { data: userData, loading: userLoading } = useDoc<User>('users', authUser?.uid ?? 'null');
  const avatar = PlaceHolderImages.find((img) => img.id === 'avatar-1');
  const auth = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/login');
  };
  
  const getInitials = (name: string | undefined) => {
    if (!name) return '??';
    return name.split(' ').map(n => n[0]).join('');
  }

  const isLoading = authLoading || userLoading;

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 py-2">
      <Logo />
      <div className="ml-auto flex items-center gap-4">
        <div className="flex items-center gap-2">
            <Wallet className="w-5 h-5 text-muted-foreground"/>
            {isLoading ? (
              <Skeleton className="h-5 w-16" />
            ) : (
              <span className="font-semibold">₱{userData?.walletBalance.toFixed(2) ?? '0.00'}</span>
            )}
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="overflow-hidden rounded-full"
            >
              <Avatar>
                {avatar && userData && <AvatarImage src={avatar.imageUrl} alt={avatar.description} data-ai-hint={avatar.imageHint} />}
                <AvatarFallback>{isLoading ? '...' : getInitials(userData?.fullName)}</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>{userData?.fullName ?? 'My Account'}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <UserIcon className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Wallet className="mr-2 h-4 w-4" />
                <span>Wallet</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <LifeBuoy className="mr-2 h-4 w-4" />
                <span>Support</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
