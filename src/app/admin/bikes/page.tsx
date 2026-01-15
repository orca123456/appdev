import { BikesTable } from "@/components/admin/bikes-table";
import { Button } from "@/components/ui/button";
import { Database } from "lucide-react";
import Link from "next/link";

export default function AdminBikesPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">Bike Fleet Management</h1>
          <p className="text-muted-foreground">
            View and manage all bikes in your fleet.
          </p>
        </div>
      </div>
      <BikesTable />
    </div>
  );
}
