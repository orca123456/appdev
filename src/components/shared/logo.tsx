import Link from "next/link";
import { Bike } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 text-foreground", className)}>
      <div className="bg-primary p-2 rounded-md">
        <Bike className="h-5 w-5 text-primary-foreground" />
      </div>
      <span className="text-xl font-bold font-headline hidden sm:inline-block">
        E-Ride Davao
      </span>
    </Link>
  );
}
