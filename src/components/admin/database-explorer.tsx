'use client';

import { useCollection } from "@/firebase";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";
import { Skeleton } from "../ui/skeleton";
import { ScrollArea } from "../ui/scroll-area";
import type { User, Bike, Rental } from "@/lib/data";

const collections = ['users', 'bikes', 'rentals'];

function CollectionViewer({ collectionName }: { collectionName: string }) {
  const { data, loading } = useCollection<User | Bike | Rental>(collectionName);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-lg">/{collectionName}</CardTitle>
      </CardHeader>
      <CardContent>
        {loading && (
          <div className="space-y-2">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-20 w-full" />
          </div>
        )}
        {!loading && (
          <Accordion type="single" collapsible className="w-full">
            {data?.map((doc: any) => (
              <AccordionItem value={doc.id} key={doc.id}>
                <AccordionTrigger className="font-mono text-sm">{doc.id}</AccordionTrigger>
                <AccordionContent>
                  <ScrollArea className="h-72 w-full rounded-md border bg-muted/50">
                    <pre className="text-xs p-4">
                      {JSON.stringify(doc, null, 2)}
                    </pre>
                  </ScrollArea>
                </AccordionContent>
              </AccordionItem>
            ))}
             {data?.length === 0 && (
                <p className="p-4 text-center text-sm text-muted-foreground">This collection is empty.</p>
             )}
          </Accordion>
        )}
      </CardContent>
    </Card>
  );
}


export function DatabaseExplorer() {
  return (
    <div className="grid gap-8 lg:grid-cols-2 xl:grid-cols-3">
      {collections.map(name => (
        <CollectionViewer key={name} collectionName={name} />
      ))}
    </div>
  );
}
