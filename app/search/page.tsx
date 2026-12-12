import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import SearchPageContent from "@/components/search-page";

function SearchFallback() {
  return (
    <div className="flex min-h-svh flex-col gap-6 p-6">
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-4">
        <Skeleton className="h-10 w-72" />
        <Skeleton className="h-4 w-full max-w-lg" />
        <Skeleton className="mt-4 h-12 w-full" />
      </div>
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-4">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-28 w-full" />
        <Skeleton className="h-28 w-full" />
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<SearchFallback />}>
      <SearchPageContent />
    </Suspense>
  );
}
