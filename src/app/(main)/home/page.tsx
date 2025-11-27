"use client";

import { Suspense } from 'react';
import { SearchSection } from "@/components/search-section";
import { useSearchParams } from "next/navigation";
import { Search, ChevronDown } from 'lucide-react';
import { PromoCard } from '@/components/promo-card';
import { universalSearch, UniversalSearchOutput } from '@/ai/flows/universal-search';
import React from 'react';
import { NewsletterSignUp } from '@/components/newsletter-signup';

function HomePageContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q');
  const [trendingCoupons, setTrendingCoupons] = React.useState<UniversalSearchOutput | null>(null);

  React.useEffect(() => {
    async function fetchTrending() {
      // Fetch all coupons and then filter for the best ones
      const results = await universalSearch({ query: '' });
      // Simple logic to find "trending" - e.g. highest percentage or cash discount
      const sorted = results.results.sort((a, b) => {
        const discountA = parseFloat(a.discount.replace('% off', '').replace('$', ''));
        const discountB = parseFloat(b.discount.replace('% off', '').replace('$', ''));
        return discountB - discountA;
      });
      setTrendingCoupons({ results: sorted.slice(0, 3) });
    }
    fetchTrending();
  }, []);

  return (
    <div className="container py-8">
      {query ? (
        <SearchSection query={query} />
      ) : (
        <>
          <div className="relative flex flex-col items-center justify-center text-center py-20 min-h-[calc(80vh-var(--header-height,4rem))] rounded-lg overflow-hidden bg-gradient-to-br from-card to-background">
            <h1 className="text-6xl md:text-8xl font-black text-primary font-headline animate-fade-in-up">
              Coupify
            </h1>
            <p className="max-w-2xl mt-4 text-lg text-muted-foreground animate-fade-in-up animation-delay-300">
              Your AI-powered companion for discovering the best promo codes and deals across the web.
              Start by searching above.
            </p>
            <div className="mt-12 animate-bounce">
              <ChevronDown className="h-8 w-8 text-muted-foreground" />
            </div>
          </div>
          <div id="trending" className="py-16">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold tracking-tight font-headline">Trending Coupons</h2>
              <p className="text-muted-foreground">The hottest deals available right now.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trendingCoupons?.results.map((code, index) => (
                <PromoCard key={`${code.code}-${index}`} {...code} />
              ))}
            </div>
          </div>
          <div className="py-16">
            <NewsletterSignUp />
          </div>
        </>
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
