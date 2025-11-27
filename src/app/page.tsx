"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import LandingAnimation from '@/components/landing-animation';

export default function LandingPage() {
  const [animationComplete, setAnimationComplete] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen w-full overflow-hidden bg-background">
      {isClient && <LandingAnimation onAnimationComplete={() => setAnimationComplete(true)} />}

      <div className={`flex flex-col items-center justify-center text-center transition-opacity duration-1000 ${animationComplete ? 'opacity-100' : 'opacity-0'}`}>
        <div className="text-center flex flex-col items-center gap-6 p-4">
          <h1 className="text-4xl md:text-6xl font-black text-primary font-headline">
            Welcome to Coupify
          </h1>
          <p className="max-w-xl md:text-lg text-muted-foreground">
            Your ultimate destination for finding and applying the best promo codes automatically. Save money on every purchase with just one click.
          </p>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-base">
            <Link href="/home">
              Find Codes Now!
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
