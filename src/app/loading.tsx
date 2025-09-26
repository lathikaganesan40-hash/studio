import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="flex flex-col items-center min-h-screen bg-background py-8 px-4 sm:py-12">
      <header className="mb-8 text-center">
        <Skeleton className="h-12 w-80 mx-auto" />
        <Skeleton className="h-6 w-72 mt-3 mx-auto" />
      </header>
      <main className="w-full max-w-2xl">
        <Card className="w-full">
          <CardHeader>
            <div className="flex justify-between items-center mb-4">
              <Skeleton className="h-4 w-1/4" />
              <Skeleton className="h-6 w-1/6" />
            </div>
            <Skeleton className="h-4 w-full" />
          </CardHeader>
          <CardContent className="space-y-4 pt-6">
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
          </CardContent>
          <CardFooter className="flex justify-end mt-4">
            <Skeleton className="h-10 w-32" />
          </CardFooter>
        </Card>
      </main>
    </div>
  );
}
