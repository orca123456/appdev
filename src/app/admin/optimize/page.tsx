import { OptimizationClient } from "@/components/admin/optimization-client";

export default function AdminOptimizePage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Station Placement Optimization</h1>
        <p className="text-muted-foreground">
          Use AI to analyze rental data and suggest optimal locations for new stations.
        </p>
      </div>
      <OptimizationClient />
    </div>
  );
}
