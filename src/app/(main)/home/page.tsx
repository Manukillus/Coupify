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
