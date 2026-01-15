import { BikesTable } from "@/components/admin/bikes-table";
import { Button } from "@/components/ui/button";
import { Database } from "lucide-react";
import Link from "next/link";

export default function AdminBikesPage() {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const firestoreUrl = `https://console.firebase.google.com/project/${projectId}/firestore/data`;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">Bike Fleet Management</h1>
          <p className="text-muted-foreground">
            View and manage all bikes in your fleet.
          </p>
        </div>
        {projectId && projectId !== 'your-project-id' && (
            <Button asChild variant="outline">
                <Link href={firestoreUrl} target="_blank">
                    <Database className="mr-2 h-4 w-4" />
                    View in Firebase
                </Link>
            </Button>
        )}
      </div>
      <BikesTable />
    </div>
  );
}
