"use client";

import { useEffect, useState } from "react";
import { universalSearch, UniversalSearchOutput } from "@/ai/flows/universal-search";
import { PromoCard } from "./promo-card";
import { Skeleton } from "./ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { Frown, Terminal } from "lucide-react";

export function SearchSection({ query }: { query: string }) {
  const [searchResult, setSearchResult] = useState<UniversalSearchOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!query) return;

    const performSearch = async () => {
      setLoading(true);
      setError(null);
      setSearchResult(null);
      try {
        const result = await universalSearch({ query });
        setSearchResult(result);
      } catch (e) {
        setError("Something went wrong. Please try again.");
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    performSearch();
  }, [query]);

  return (
    <div>
      <h2 className="text-3xl font-bold tracking-tight mb-6 font-headline">
        Results for "{query}"
      </h2>

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      )}

      {error && (
        <Alert variant="destructive" className="mt-8">
          <Terminal className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {!loading && searchResult?.results && searchResult.results.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {searchResult.results.map((code, index) => (
            <PromoCard key={`${code.code}-${index}`} {...code} />
          ))}
        </div>
      )}

      {!loading && (!searchResult?.results || searchResult.results.length === 0) && !error && (
        <div className="flex flex-col items-center justify-center text-center py-20">
            <div className="p-6 bg-muted rounded-full mb-6">
                <Frown className="h-12 w-12 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-bold">No results found</h2>
            <p className="mt-2 text-muted-foreground">
                We couldn't find any promo codes matching your search. Try a different term.
            </p>
        </div>
      )}
    </div>
  );
}

const CardSkeleton = () => (
    <div className="flex flex-col space-y-3">
        <Skeleton className="h-48 w-full rounded-xl" />
        <div className="space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        </div>
    </div>
)
