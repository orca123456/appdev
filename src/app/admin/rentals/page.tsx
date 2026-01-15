import { RentalsTable } from "@/components/admin/rentals-table";

export default function AdminRentalsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Rental History</h1>
        <p className="text-muted-foreground">
          A complete log of all rental transactions.
        </p>
      </div>
      <RentalsTable />
    </div>
  );
}
