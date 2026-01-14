import { RentersTable } from "@/components/admin/renters-table";

export default function AdminRentersPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Renters Management</h1>
        <p className="text-muted-foreground">
          View and manage all registered client accounts.
        </p>
      </div>
      <RentersTable />
    </div>
  );
}
