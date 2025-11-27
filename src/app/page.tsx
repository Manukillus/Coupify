"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import LandingAnimation from '@/components/landing-animation';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';


export default function LandingPage() {
  const [animationComplete, setAnimationComplete] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const placeholderImage = PlaceHolderImages.find(p => p.id === "landing-page-hero")

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen w-full overflow-hidden bg-background">
      {isClient && <LandingAnimation onAnimationComplete={() => setAnimationComplete(true)} />}

      <div className={`w-full transition-opacity duration-1000 ${animationComplete ? 'opacity-100' : 'opacity-0'}`}>
        <div className="container mx-auto px-4 py-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left flex flex-col items-center md:items-start gap-6 p-4">
              <h1 className="text-4xl md:text-6xl font-black text-primary font-headline">
                Welcome to Coupify
              </h1>
              <p className="max-w-xl md:text-lg text-muted-foreground">
                Your ultimate destination for finding and applying the best promo codes automatically. Save money on every purchase with just one click.
              </p>
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-base mt-4">
                <Link href="/home">
                  Find Codes Now!
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="flex justify-center">
              {placeholderImage && (
                <Image
                  src={placeholderImage.imageUrl}
                  alt={placeholderImage.description}
                  width={600}
                  height={400}
                  data-ai-hint={placeholderImage.imageHint}
                  className="rounded-lg shadow-2xl"
                  priority
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
