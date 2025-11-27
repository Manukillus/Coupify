"use client";

import { Suspense } from 'react';
import { SearchSection } from "@/components/search-section";
import { useSearchParams } from "next/navigation";
import { Search } from 'lucide-react';

function HomePageContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q');

  return (
    <div className="container py-8">
      {query ? (
        <SearchSection query={query} />
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-20 min-h-[60vh]">
          <div className="p-6 bg-primary/10 rounded-full mb-6">
            <Search className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight lg:text-5xl font-headline">
            Find Your Next Great Deal
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Use the search bar above to find promo codes for anything you're shopping for &mdash; from electronics to fashion, groceries, and more.
          </p>
        </div>
      )}
    </div>
  );
}

export default function HomePage() {
    return (
        <Suspense>
            <HomePageContent />
        </Suspense>
    )
}
