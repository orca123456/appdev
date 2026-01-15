import { DatabaseExplorer } from "@/components/admin/database-explorer";

export default function AdminDatabasePage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Firestore Database</h1>
        <p className="text-muted-foreground">
          A direct view of the raw JSON data in your collections.
        </p>
      </div>
      <DatabaseExplorer />
    </div>
  );
}
